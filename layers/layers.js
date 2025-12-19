var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_BomenBeleid3857_1 = new ol.format.GeoJSON();
var features_BomenBeleid3857_1 = format_BomenBeleid3857_1.readFeatures(json_BomenBeleid3857_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BomenBeleid3857_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BomenBeleid3857_1.addFeatures(features_BomenBeleid3857_1);
var lyr_BomenBeleid3857_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BomenBeleid3857_1, 
                style: style_BomenBeleid3857_1,
                popuplayertitle: 'BomenBeleid3857',
                interactive: true,
    title: 'BomenBeleid3857<br />\
    <img src="styles/legend/BomenBeleid3857_1_0.png" /> Snoeien<br />\
    <img src="styles/legend/BomenBeleid3857_1_1.png" /> Vervangen<br />\
    <img src="styles/legend/BomenBeleid3857_1_2.png" /> Verwijderen<br />\
    <img src="styles/legend/BomenBeleid3857_1_3.png" /> <br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_BomenBeleid3857_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_BomenBeleid3857_1];
lyr_BomenBeleid3857_1.set('fieldAliases', {'BMN_ID': 'BMN_ID', 'BMN_WIJK': 'BMN_WIJK', 'BMN_BUURT': 'BMN_BUURT', 'BMN_STRAAT': 'BMN_STRAAT', 'BMN_STRUCTUURELEMENT': 'BMN_STRUCTUURELEMENT', 'BMN_BEHEERDER': 'BMN_BEHEERDER', 'BMN_EIGENAAR': 'BMN_EIGENAAR', 'BMN_ONDERHOUDSPLICHTIGE': 'BMN_ONDERHOUDSPLICHTIGE', 'BMN_BOOMSOORT_LAT': 'BMN_BOOMSOORT_LAT', 'BMN_BOOMSOORT_NED': 'BMN_BOOMSOORT_NED', 'BMN_STANDPLAATS': 'BMN_STANDPLAATS', 'BMN_LAAD_DATUM': 'BMN_LAAD_DATUM', 'BMN_PLANTJAAR': 'BMN_PLANTJAAR', 'BMN_GROEISNELHEID': 'BMN_GROEISNELHEID', 'BMN_BLD_BIJZONDERE_STATUS': 'BMN_BLD_BIJZONDERE_STATUS', 'BMN_BOOMNUMMER': 'BMN_BOOMNUMMER', 'BMN_GEOVISIA_ID': 'BMN_GEOVISIA_ID', 'OBJECTID': 'OBJECTID', 'BMN_LAT_KORT': 'BMN_LAT_KORT', 'BMN_BHR_BOOMHOOGTE': 'BMN_BHR_BOOMHOOGTE', 'BMN_KLASSE': 'BMN_KLASSE', 'BMN_LAT_KORT_SEL': 'BMN_LAT_KORT_SEL', 'BMN_COM_SEL_GRT': 'BMN_COM_SEL_GRT', 'BMN_INSPECTIEDATUM': 'BMN_INSPECTIEDATUM', 'BMN_CONDITIE': 'BMN_CONDITIE', 'BMN_RISICOKLASSE': 'BMN_RISICOKLASSE', 'BMN_BEOOGDEOMLOOPTIJD': 'BMN_BEOOGDEOMLOOPTIJD', '251219_bomen_zoetermeer_Straat': '251219_bomen_zoetermeer_Straat', '251219_bomen_zoetermeer_Maatregelen': '251219_bomen_zoetermeer_Maatregelen', '251219_bomen_zoetermeer_Bomenaantal': '251219_bomen_zoetermeer_Bomenaantal', '251219_bomen_zoetermeer_Boomnummers': '251219_bomen_zoetermeer_Boomnummers', });
lyr_BomenBeleid3857_1.set('fieldImages', {'BMN_ID': 'Range', 'BMN_WIJK': 'TextEdit', 'BMN_BUURT': 'TextEdit', 'BMN_STRAAT': 'TextEdit', 'BMN_STRUCTUURELEMENT': 'TextEdit', 'BMN_BEHEERDER': 'TextEdit', 'BMN_EIGENAAR': 'TextEdit', 'BMN_ONDERHOUDSPLICHTIGE': 'TextEdit', 'BMN_BOOMSOORT_LAT': 'TextEdit', 'BMN_BOOMSOORT_NED': 'TextEdit', 'BMN_STANDPLAATS': 'TextEdit', 'BMN_LAAD_DATUM': 'DateTime', 'BMN_PLANTJAAR': 'TextEdit', 'BMN_GROEISNELHEID': 'TextEdit', 'BMN_BLD_BIJZONDERE_STATUS': 'TextEdit', 'BMN_BOOMNUMMER': 'TextEdit', 'BMN_GEOVISIA_ID': 'TextEdit', 'OBJECTID': 'Range', 'BMN_LAT_KORT': 'TextEdit', 'BMN_BHR_BOOMHOOGTE': 'TextEdit', 'BMN_KLASSE': 'Range', 'BMN_LAT_KORT_SEL': 'TextEdit', 'BMN_COM_SEL_GRT': 'TextEdit', 'BMN_INSPECTIEDATUM': 'TextEdit', 'BMN_CONDITIE': 'TextEdit', 'BMN_RISICOKLASSE': 'TextEdit', 'BMN_BEOOGDEOMLOOPTIJD': 'Range', '251219_bomen_zoetermeer_Straat': 'TextEdit', '251219_bomen_zoetermeer_Maatregelen': 'TextEdit', '251219_bomen_zoetermeer_Bomenaantal': 'TextEdit', '251219_bomen_zoetermeer_Boomnummers': 'TextEdit', });
lyr_BomenBeleid3857_1.set('fieldLabels', {'BMN_ID': 'inline label - always visible', 'BMN_WIJK': 'inline label - always visible', 'BMN_BUURT': 'inline label - always visible', 'BMN_STRAAT': 'inline label - always visible', 'BMN_STRUCTUURELEMENT': 'inline label - always visible', 'BMN_BEHEERDER': 'inline label - always visible', 'BMN_EIGENAAR': 'inline label - always visible', 'BMN_ONDERHOUDSPLICHTIGE': 'inline label - always visible', 'BMN_BOOMSOORT_LAT': 'inline label - always visible', 'BMN_BOOMSOORT_NED': 'inline label - always visible', 'BMN_STANDPLAATS': 'inline label - always visible', 'BMN_LAAD_DATUM': 'inline label - always visible', 'BMN_PLANTJAAR': 'inline label - always visible', 'BMN_GROEISNELHEID': 'inline label - always visible', 'BMN_BLD_BIJZONDERE_STATUS': 'inline label - always visible', 'BMN_BOOMNUMMER': 'inline label - always visible', 'BMN_GEOVISIA_ID': 'inline label - always visible', 'OBJECTID': 'inline label - always visible', 'BMN_LAT_KORT': 'inline label - always visible', 'BMN_BHR_BOOMHOOGTE': 'inline label - always visible', 'BMN_KLASSE': 'inline label - always visible', 'BMN_LAT_KORT_SEL': 'inline label - always visible', 'BMN_COM_SEL_GRT': 'inline label - always visible', 'BMN_INSPECTIEDATUM': 'inline label - always visible', 'BMN_CONDITIE': 'inline label - always visible', 'BMN_RISICOKLASSE': 'inline label - always visible', 'BMN_BEOOGDEOMLOOPTIJD': 'inline label - always visible', '251219_bomen_zoetermeer_Straat': 'inline label - always visible', '251219_bomen_zoetermeer_Maatregelen': 'inline label - always visible', '251219_bomen_zoetermeer_Bomenaantal': 'inline label - always visible', '251219_bomen_zoetermeer_Boomnummers': 'inline label - always visible', });
lyr_BomenBeleid3857_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});