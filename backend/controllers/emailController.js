const Email = require("../models/Email");

exports.processEmail = async (req, res) => {
  try {

    const { emailText } = req.body;

    let category = "UNKNOWN";

    if (
      emailText.toUpperCase().includes("OPEN") ||
      emailText.toUpperCase().includes("DWT")
    ) {
      category = "TONNAGE";
    }

    if (
      emailText.toUpperCase().includes("LOAD PORT") ||
      emailText.toUpperCase().includes("DISCHARGE PORT")
    ) {
      category = "CARGO_VC";
    }

    if (
      emailText.toUpperCase().includes("DELIVERY") ||
      emailText.toUpperCase().includes("REDELIVERY")
    ) {
      category = "CARGO_TC";
    }

    let extractedData = {};
    // TONNAGE
if (category === "TONNAGE") {

    const vesselMatch =
        emailText.match(/MV\s+([A-Z\s]+?)\s+DWT/i);

    const dwtMatch =
        emailText.match(/DWT\s+(\d+)/i);

    const openMatch =
        emailText.match(/OPEN\s+([A-Z\s,]+)/i);

    extractedData = {
        vesselName: vesselMatch ? vesselMatch[1].trim() : "",
        vesselSize: dwtMatch ? dwtMatch[1] : "",
        openPort: openMatch ? openMatch[1].trim() : ""
    };
}

// CARGO VC
if (category === "CARGO_VC") {

    const cargoMatch =
        emailText.match(/MTS\s+([^\n\r]+)/i);

    const loadMatch =
        emailText.match(/LOAD PORT\s*:\s*(.+)/i);

    const dischargeMatch =
        emailText.match(/DISCHARGE PORT\s*:\s*(.+)/i);

    const laycanMatch =
        emailText.match(/LAYCAN\s*:\s*(.+)/i);

    extractedData = {
        cargoName: cargoMatch ? cargoMatch[1].trim() : "",
        loadingPort: loadMatch ? loadMatch[1].trim() : "",
        dischargePort: dischargeMatch ? dischargeMatch[1].trim() : "",
        laycan: laycanMatch ? laycanMatch[1].trim() : ""
    };
}

// CARGO TC
if (category === "CARGO_TC") {

    const accountMatch =
        emailText.match(/ACC\s+(.+)/i);

    const deliveryMatch =
        emailText.match(/DELIVERY\s+(.+)/i);

    const redeliveryMatch =
        emailText.match(/REDELIVERY\s+(.+)/i);

    const durationMatch =
        emailText.match(/DURATION\s+(.+)/i);

    extractedData = {
        accountName: accountMatch ? accountMatch[1].trim() : "",
        deliveryPort: deliveryMatch ? deliveryMatch[1].trim() : "",
        redeliveryPort: redeliveryMatch ? redeliveryMatch[1].trim() : "",
        duration: durationMatch ? durationMatch[1].trim() : ""
    };
}

    

    const newEmail = new Email({
      rawEmail: emailText,
      category,
      extractedData
    });

    await newEmail.save();

    res.json({
      success: true,
      category,
      extractedData
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};
exports.getEmails = async (req, res) => {
  try {

    const emails = await Email.find().sort({
      createdAt: -1
    });

    res.json(emails);

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};
exports.matchEmails = async (req, res) => {
  try {

    const tonnageEmails = await Email.find({
      category: "TONNAGE"
    });

    const cargoEmails = await Email.find({
      $or: [
        { category: "CARGO VC" },
        { category: "CARGO_TC" },
        { category: "CARGO_VC" }
      ]
    });

    let matches = [];

    tonnageEmails.forEach((vessel) => {

      cargoEmails.forEach((cargo) => {

        matches.push({
          vessel:
            vessel.extractedData?.vesselName || "Unknown",

          cargo:
            cargo.extractedData?.cargoName || "Unknown"
        });

      });

    });

    res.json(matches);

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};
exports.getStats = async (req, res) => {

  try {

    const tonnageCount =
      await Email.countDocuments({
        category: "TONNAGE"
      });

    const cargoVCCount =
      await Email.countDocuments({
        $or: [
          { category: "CARGO VC" },
          { category: "CARGO_VC" }
        ]
      });

    const cargoTCCount =
      await Email.countDocuments({
        $or: [
          { category: "CARGO TC" },
          { category: "CARGO_TC" }
        ]
      });

    res.json({
      tonnageCount,
      cargoVCCount,
      cargoTCCount
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};
exports.getStats = async (req, res) => {

  try {

    const totalEmails =
      await Email.countDocuments();

    const tonnage =
      await Email.countDocuments({
        category: "TONNAGE"
      });

    const cargoVC =
      await Email.countDocuments({
        $or: [
          { category: "CARGO_VC" },
          { category: "CARGO VC" }
        ]
      });

    const cargoTC =
      await Email.countDocuments({
        $or: [
          { category: "CARGO_TC" },
          { category: "CARGO TC" }
        ]
      });

    res.json({
      totalEmails,
      tonnage,
      cargoVC,
      cargoTC
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};