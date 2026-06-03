exports.findMatches = (
    vessels,
    cargos
) => {

    const matches = [];

    vessels.forEach(vessel => {

        cargos.forEach(cargo => {

            if(
                vessel.extractedData?.openPort &&
                cargo.extractedData?.loadingPort
            ){

                if(
                    vessel.extractedData.openPort
                    .toUpperCase()
                    .includes(
                        cargo.extractedData.loadingPort
                        .toUpperCase()
                    )
                ){

                    matches.push({

                        vessel:
                        vessel.extractedData.vesselName,

                        cargo:
                        cargo.extractedData.cargoName

                    });

                }

            }

        });

    });

    return matches;
};