const Item = require("../models/Item");

function normStr(v) {
  const s = v === undefined || v === null ? "" : String(v);
  return s.trim();
}

function isValidTipo(v) {
  return v === "PERDIDO" || v === "ENCONTRADO";
}

function isValidStatus(v) {
  return v === "ABERTO" || v === "RESOLVIDO";
}

async function criarItem(req, res) {
  try {
    const titulo = normStr(req.body && req.body.titulo);
    const descricao = normStr(req.body && req.body.descricao);
    const tipo = normStr(req.body && req.body.tipo);
    const local = normStr(req.body && req.body.local);
    const contato = normStr(req.body && req.body.contato);
    const imagemUrl = normStr(req.body && req.body.imagemUrl);

    if (!titulo) return res.status(400).json({ error: "TITULO_OBRIGATORIO" });
    if (!isValidTipo(tipo)) return res.status(400).json({ error: "TIPO_INVALIDO" });
    if (!local) return res.status(400).json({ error: "LOCAL_OBRIGATORIO" });
    if (!contato) return res.status(400).json({ error: "CONTATO_OBRIGATORIO" });

    const item = await Item.create({
      titulo,
      descricao,
      tipo,
      local,
      contato,
      imagemUrl,
      status: "ABERTO"
    });

    res.status(201).json(item);
  } catch (e) {
    res.status(500).json({ error: "ERRO_INTERNO" });
  }
}

async function listarItems(req, res) {
  try {
    const tipo = normStr(req.query && req.query.tipo);
    const status = normStr(req.query && req.query.status);
    const search = normStr(req.query && req.query.search);

    const filter = {};
    if (isValidTipo(tipo)) filter.tipo = tipo;
    if (isValidStatus(status)) filter.status = status;

    if (search) {
      filter.$or = [
        { titulo: { $regex: search, $options: "i" } },
        { descricao: { $regex: search, $options: "i" } },
        { local: { $regex: search, $options: "i" } }
      ];
    }

    const items = await Item.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (e) {
    res.status(500).json({ error: "ERRO_INTERNO" });
  }
}

async function obterItem(req, res) {
  try {
    const { id } = req.params;
    const item = await Item.findById(id);
    if (!item) return res.status(404).json({ error: "NAO_ENCONTRADO" });
    res.json(item);
  } catch (e) {
    res.status(400).json({ error: "ID_INVALIDO" });
  }
}

async function atualizarStatus(req, res) {
  try {
    const { id } = req.params;
    const status = normStr(req.body && req.body.status);
    if (!isValidStatus(status)) return res.status(400).json({ error: "STATUS_INVALIDO" });

    const item = await Item.findByIdAndUpdate(id, { status }, { new: true });
    if (!item) return res.status(404).json({ error: "NAO_ENCONTRADO" });
    res.json(item);
  } catch (e) {
    res.status(400).json({ error: "ID_INVALIDO" });
  }
}

async function deletarItem(req, res) {
  try {
    const { id } = req.params;
    const item = await Item.findByIdAndDelete(id);
    if (!item) return res.status(404).json({ error: "NAO_ENCONTRADO" });
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: "ID_INVALIDO" });
  }
}

async function stats(req, res) {
  try {
    const items = await Item.find({}, { tipo: 1, status: 1, _id: 0 });
    const agg = items.reduce((acc, it) => {
      acc.total += 1;
      if (it.status === "RESOLVIDO") acc.resolvidos += 1;
      if (it.status === "ABERTO") acc.abertos += 1;
      if (it.tipo === "PERDIDO") acc.porTipo.PERDIDO += 1;
      if (it.tipo === "ENCONTRADO") acc.porTipo.ENCONTRADO += 1;
      return acc;
    }, { total: 0, resolvidos: 0, abertos: 0, porTipo: { PERDIDO: 0, ENCONTRADO: 0 } });

    const taxaResolucao = agg.total === 0 ? 0 : Math.round((agg.resolvidos / agg.total) * 100);
    res.json({ ...agg, taxaResolucao });
  } catch (e) {
    res.status(500).json({ error: "ERRO_INTERNO" });
  }
}

module.exports = { criarItem, listarItems, obterItem, atualizarStatus, deletarItem, stats };
