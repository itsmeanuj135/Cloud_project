function recommend(workload) {

    let serviceModel = "PaaS";
    let serviceReason = "";

    let deploymentModel = "Public";
    let deploymentReason = "";

    if (workload.needsOsControl) {
        serviceModel = "IaaS";
        serviceReason =
            "OS-level control is required. IaaS provides this control.";
    }
    else {
        serviceReason =
            "PaaS provides managed application hosting without requiring OS management.";
    }

    if (workload.dataMustStayOnCampus) {
        deploymentModel = "Private";

        deploymentReason =
            "Data must remain on campus, so private deployment is recommended.";
    }
    else {
        deploymentReason =
            "No campus-only data restriction was specified, so public deployment is suitable.";
    }

    return {
        serviceModel,
        serviceReason,
        deploymentModel,
        deploymentReason
    };
}

module.exports = { recommend };