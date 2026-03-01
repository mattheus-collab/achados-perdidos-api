const mongoose = require("mongoose");

const ItemSchema = new mongoose.Schema(
  {
    titulo: { type: String, required: true, trim: true },
    descricao: { type: String, default: "", trim: true },
    tipo: { type: String, required: true, enum: ["PERDIDO", "ENCONTRADO"] },
    status: { type: String, required: true, enum: ["ABERTO", "RESOLVIDO"], default: "ABERTO" },
    local: { type: String, required: true, trim: true },
    contato: { type: String, required: true, trim: true },
    imagemUrl: { type: String, default: "", trim: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Item", ItemSchema);
