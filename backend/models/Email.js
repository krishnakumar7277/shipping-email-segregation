const mongoose = require("mongoose");

const EmailSchema = new mongoose.Schema(
{
    category: {
        type: String,
        required: true
    },

    rawEmail: {
        type: String,
        required: true
    },

    extractedData: {
        type: Object,
        default: {}
    }
},
{
    timestamps: true
}
);

module.exports = mongoose.model("Email", EmailSchema);