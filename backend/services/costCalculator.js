const C = require("../config/constants");

function getBestIaaS(peakRps) {
    let best = null;

    for (let s = 0; s <= 20; s++) {
        for (let m = 0; m <= 20; m++) {
            for (let l = 0; l <= 20; l++) {

                let capacity =
                    (s * 100 + m * 200 + l * 400) *
                    C.targetUtilisation;

                if (capacity < peakRps) {
                    continue;
                }

                let hourlyCost =
                    (s * 4) + (m * 8) + (l * 16);

                if (best === null || hourlyCost < best.hourlyCost) {
                    best = {
                        small: s,
                        medium: m,
                        large: l,
                        hourlyCost
                    };
                }
            }
        }
    }

    return best;
}

function calculateCosts(workload) {

    const users = Number(workload.users) || 0;
    const storage = (Number(workload.storageGb) || 0) * 2;
    const transfer = (Number(workload.dataOutGb) || 0) * 5;
    const peak = Number(workload.peakRps) || 0;

    const iaas = getBestIaaS(peak);

    const iaasCompute = iaas.hourlyCost * 720;
    const reservedCompute = iaasCompute * 0.60;

    const paasInstances = Math.max(
        1,
        Math.ceil(peak / (150 * 0.70))
    );

    const paasCompute = paasInstances * 6 * 720;

    const saasCompute = users * 150;

    const onPremInstances = Math.max(
        1,
        Math.ceil(peak / (400 * 0.70))
    );

    const onPremCompute =
        onPremInstances * ((240000 / 36) + 3000);

    return [
        {
            model: "On-demand IaaS",
            compute: iaasCompute,
            storage,
            transfer,
            total: iaasCompute + storage + transfer,
            instances: iaas
        },
        {
            model: "Reserved IaaS",
            compute: reservedCompute,
            storage,
            transfer,
            total: reservedCompute + storage + transfer,
            instances: iaas
        },
        {
            model: "PaaS",
            compute: paasCompute,
            storage,
            transfer,
            total: paasCompute + storage + transfer,
            instances: paasInstances
        },
        {
            model: "SaaS",
            compute: saasCompute,
            storage: 0,
            transfer: 0,
            total: saasCompute
        },
        {
            model: "On-premise",
            compute: onPremCompute,
            storage: 0,
            transfer: 0,
            total: onPremCompute
        }
    ];
}

module.exports = { calculateCosts };
