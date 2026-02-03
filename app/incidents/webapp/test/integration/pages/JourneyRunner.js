sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"incidents/cap/ui/incidents/test/integration/pages/IncidentsList",
	"incidents/cap/ui/incidents/test/integration/pages/IncidentsObjectPage"
], function (JourneyRunner, IncidentsList, IncidentsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('incidents/cap/ui/incidents') + '/test/flp.html#app-preview',
        pages: {
			onTheIncidentsList: IncidentsList,
			onTheIncidentsObjectPage: IncidentsObjectPage
        },
        async: true
    });

    return runner;
});

