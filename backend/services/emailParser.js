function classifyEmail(emailText) {

    const text = emailText.toLowerCase();

    if (
        text.includes("open") &&
        text.includes("dwt")
    ) {
        return "TONNAGE";
    }

    if (
        text.includes("load port") ||
        text.includes("loading port") ||
        text.includes("discharge port") ||
        text.includes("laycan")
    ) {
        return "CARGO_VC";
    }

    if (
        text.includes("delivery") ||
        text.includes("redelivery") ||
        text.includes("tct")
    ) {
        return "CARGO_TC";
    }

    return "UNKNOWN";
}

function extractTonnageData(emailText) {

    const vesselMatch =
        emailText.match(/MV\s+([A-Z\s]+)/i);

    const dwtMatch =
        emailText.match(/DWT\s+(\d+)/i);

    const portMatch =
        emailText.match(/OPEN\s+([A-Z\s]+)/i);

    return {

        vesselName:
            vesselMatch
                ? vesselMatch[1].trim()
                : "",

        vesselSize:
            dwtMatch
                ? dwtMatch[1]
                : "",

        openPort:
            portMatch
                ? portMatch[1].trim()
                : ""
    };
}

function extractVCCargoData(emailText) {

    return {

        cargoName:
            (emailText.match(/(\d+[,\d]*)\s*MTS\s*(.*)/i) || [])[2] || "",

        loadingPort:
            (emailText.match(/LOAD PORT\s*:\s*(.*)/i) || [])[1] || "",

        dischargePort:
            (emailText.match(/DISCHARGE PORT\s*:\s*(.*)/i) || [])[1] || "",

        laycan:
            (emailText.match(/LAYCAN\s*:\s*(.*)/i) || [])[1] || ""

    };
}

function extractTCCargoData(emailText) {

    return {

        accountName:
            (emailText.match(/ACC\s+(.*)/i) || [])[1] || "",

        deliveryPort:
            (emailText.match(/DELIVERY\s+(.*)/i) || [])[1] || "",

        redeliveryPort:
            (emailText.match(/REDELIVERY\s+(.*)/i) || [])[1] || "",

        duration:
            (emailText.match(/DURATION\s+(.*)/i) || [])[1] || ""

    };
}

module.exports = {
    classifyEmail,
    extractTonnageData,
    extractVCCargoData,
    extractTCCargoData
};