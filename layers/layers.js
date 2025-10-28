var wms_layers = [];


        var lyr_GoogleSatelliteHybrid_0 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_OpenStreetMap_1 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Greinplast_2 = new ol.format.GeoJSON();
var features_Greinplast_2 = format_Greinplast_2.readFeatures(json_Greinplast_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Greinplast_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Greinplast_2.addFeatures(features_Greinplast_2);
var lyr_Greinplast_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Greinplast_2, 
                style: style_Greinplast_2,
                popuplayertitle: 'Greinplast',
                interactive: true,
                title: '<img src="styles/legend/Greinplast_2.png" /> Greinplast'
            });
var format_Patio_3 = new ol.format.GeoJSON();
var features_Patio_3 = format_Patio_3.readFeatures(json_Patio_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Patio_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Patio_3.addFeatures(features_Patio_3);
var lyr_Patio_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Patio_3, 
                style: style_Patio_3,
                popuplayertitle: 'Patio',
                interactive: true,
                title: '<img src="styles/legend/Patio_3.png" /> Patio'
            });
var format_Hipper_4 = new ol.format.GeoJSON();
var features_Hipper_4 = format_Hipper_4.readFeatures(json_Hipper_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Hipper_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Hipper_4.addFeatures(features_Hipper_4);
var lyr_Hipper_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Hipper_4, 
                style: style_Hipper_4,
                popuplayertitle: 'Hipper',
                interactive: true,
                title: '<img src="styles/legend/Hipper_4.png" /> Hipper'
            });
var format_Szop_5 = new ol.format.GeoJSON();
var features_Szop_5 = format_Szop_5.readFeatures(json_Szop_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Szop_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Szop_5.addFeatures(features_Szop_5);
var lyr_Szop_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Szop_5, 
                style: style_Szop_5,
                popuplayertitle: 'Szop',
                interactive: true,
                title: '<img src="styles/legend/Szop_5.png" /> Szop'
            });
var format_OBI_6 = new ol.format.GeoJSON();
var features_OBI_6 = format_OBI_6.readFeatures(json_OBI_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_OBI_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_OBI_6.addFeatures(features_OBI_6);
var lyr_OBI_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_OBI_6, 
                style: style_OBI_6,
                popuplayertitle: 'OBI',
                interactive: true,
                title: '<img src="styles/legend/OBI_6.png" /> OBI'
            });
var format_MerkuryMarket_7 = new ol.format.GeoJSON();
var features_MerkuryMarket_7 = format_MerkuryMarket_7.readFeatures(json_MerkuryMarket_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MerkuryMarket_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MerkuryMarket_7.addFeatures(features_MerkuryMarket_7);
var lyr_MerkuryMarket_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MerkuryMarket_7, 
                style: style_MerkuryMarket_7,
                popuplayertitle: 'Merkury Market',
                interactive: true,
                title: '<img src="styles/legend/MerkuryMarket_7.png" /> Merkury Market'
            });
var format_Pszczka_8 = new ol.format.GeoJSON();
var features_Pszczka_8 = format_Pszczka_8.readFeatures(json_Pszczka_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pszczka_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pszczka_8.addFeatures(features_Pszczka_8);
var lyr_Pszczka_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pszczka_8, 
                style: style_Pszczka_8,
                popuplayertitle: 'Pszczółka',
                interactive: true,
                title: '<img src="styles/legend/Pszczka_8.png" /> Pszczółka'
            });
var format_Jula_9 = new ol.format.GeoJSON();
var features_Jula_9 = format_Jula_9.readFeatures(json_Jula_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jula_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jula_9.addFeatures(features_Jula_9);
var lyr_Jula_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jula_9, 
                style: style_Jula_9,
                popuplayertitle: 'Jula',
                interactive: true,
                title: '<img src="styles/legend/Jula_9.png" /> Jula'
            });
var format_LeroyMerlin_10 = new ol.format.GeoJSON();
var features_LeroyMerlin_10 = format_LeroyMerlin_10.readFeatures(json_LeroyMerlin_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LeroyMerlin_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LeroyMerlin_10.addFeatures(features_LeroyMerlin_10);
var lyr_LeroyMerlin_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LeroyMerlin_10, 
                style: style_LeroyMerlin_10,
                popuplayertitle: 'Leroy Merlin',
                interactive: true,
                title: '<img src="styles/legend/LeroyMerlin_10.png" /> Leroy Merlin'
            });
var format_CastoramaSmart_11 = new ol.format.GeoJSON();
var features_CastoramaSmart_11 = format_CastoramaSmart_11.readFeatures(json_CastoramaSmart_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CastoramaSmart_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CastoramaSmart_11.addFeatures(features_CastoramaSmart_11);
var lyr_CastoramaSmart_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CastoramaSmart_11, 
                style: style_CastoramaSmart_11,
                popuplayertitle: 'Castorama Smart',
                interactive: true,
                title: '<img src="styles/legend/CastoramaSmart_11.png" /> Castorama Smart'
            });
var format_Castorama_12 = new ol.format.GeoJSON();
var features_Castorama_12 = format_Castorama_12.readFeatures(json_Castorama_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Castorama_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Castorama_12.addFeatures(features_Castorama_12);
var lyr_Castorama_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Castorama_12, 
                style: style_Castorama_12,
                popuplayertitle: 'Castorama ',
                interactive: true,
                title: '<img src="styles/legend/Castorama_12.png" /> Castorama '
            });
var format_PSBMrwka_13 = new ol.format.GeoJSON();
var features_PSBMrwka_13 = format_PSBMrwka_13.readFeatures(json_PSBMrwka_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PSBMrwka_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PSBMrwka_13.addFeatures(features_PSBMrwka_13);
var lyr_PSBMrwka_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PSBMrwka_13, 
                style: style_PSBMrwka_13,
                popuplayertitle: 'PSB Mrówka',
                interactive: true,
                title: '<img src="styles/legend/PSBMrwka_13.png" /> PSB Mrówka'
            });
var format_MrwkiExpress_14 = new ol.format.GeoJSON();
var features_MrwkiExpress_14 = format_MrwkiExpress_14.readFeatures(json_MrwkiExpress_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MrwkiExpress_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MrwkiExpress_14.addFeatures(features_MrwkiExpress_14);
var lyr_MrwkiExpress_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MrwkiExpress_14, 
                style: style_MrwkiExpress_14,
                popuplayertitle: 'Mrówki Express',
                interactive: true,
                title: '<img src="styles/legend/MrwkiExpress_14.png" /> Mrówki Express'
            });
var format_MrwkaMini_15 = new ol.format.GeoJSON();
var features_MrwkaMini_15 = format_MrwkaMini_15.readFeatures(json_MrwkaMini_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MrwkaMini_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MrwkaMini_15.addFeatures(features_MrwkaMini_15);
var lyr_MrwkaMini_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MrwkaMini_15, 
                style: style_MrwkaMini_15,
                popuplayertitle: 'Mrówka Mini',
                interactive: true,
                title: '<img src="styles/legend/MrwkaMini_15.png" /> Mrówka Mini'
            });
var format_Mrwka_16 = new ol.format.GeoJSON();
var features_Mrwka_16 = format_Mrwka_16.readFeatures(json_Mrwka_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Mrwka_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Mrwka_16.addFeatures(features_Mrwka_16);
var lyr_Mrwka_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Mrwka_16, 
                style: style_Mrwka_16,
                popuplayertitle: 'Mrówka',
                interactive: true,
                title: '<img src="styles/legend/Mrwka_16.png" /> Mrówka'
            });
var format_BricoMarche_17 = new ol.format.GeoJSON();
var features_BricoMarche_17 = format_BricoMarche_17.readFeatures(json_BricoMarche_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BricoMarche_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BricoMarche_17.addFeatures(features_BricoMarche_17);
var lyr_BricoMarche_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BricoMarche_17, 
                style: style_BricoMarche_17,
                popuplayertitle: 'BricoMarche',
                interactive: true,
                title: '<img src="styles/legend/BricoMarche_17.png" /> BricoMarche'
            });
var group_MapyPodkadowe = new ol.layer.Group({
                                layers: [lyr_GoogleSatelliteHybrid_0,lyr_OpenStreetMap_1,],
                                fold: 'open',
                                title: 'Mapy Podkładowe'});

lyr_GoogleSatelliteHybrid_0.setVisible(true);lyr_OpenStreetMap_1.setVisible(true);lyr_Greinplast_2.setVisible(true);lyr_Patio_3.setVisible(true);lyr_Hipper_4.setVisible(true);lyr_Szop_5.setVisible(true);lyr_OBI_6.setVisible(true);lyr_MerkuryMarket_7.setVisible(true);lyr_Pszczka_8.setVisible(true);lyr_Jula_9.setVisible(true);lyr_LeroyMerlin_10.setVisible(true);lyr_CastoramaSmart_11.setVisible(true);lyr_Castorama_12.setVisible(true);lyr_PSBMrwka_13.setVisible(true);lyr_MrwkiExpress_14.setVisible(true);lyr_MrwkaMini_15.setVisible(true);lyr_Mrwka_16.setVisible(true);lyr_BricoMarche_17.setVisible(true);
var layersList = [group_MapyPodkadowe,lyr_Greinplast_2,lyr_Patio_3,lyr_Hipper_4,lyr_Szop_5,lyr_OBI_6,lyr_MerkuryMarket_7,lyr_Pszczka_8,lyr_Jula_9,lyr_LeroyMerlin_10,lyr_CastoramaSmart_11,lyr_Castorama_12,lyr_PSBMrwka_13,lyr_MrwkiExpress_14,lyr_MrwkaMini_15,lyr_Mrwka_16,lyr_BricoMarche_17];
lyr_Greinplast_2.set('fieldAliases', {'fid': 'fid', 'nazwa': 'nazwa', 'województwo': 'województwo', 'kod pocztowy': 'kod pocztowy', 'adres': 'adres', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_name': 'display_name', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_Patio_3.set('fieldAliases', {'fid': 'fid', 'nazwa': 'nazwa', 'województwo': 'województwo', 'kod pocztowy': 'kod pocztowy', 'adres': 'adres', 'powierzchnia': 'powierzchnia', 'field_6': 'field_6', 'field_7': 'field_7', 'field_8': 'field_8', 'field_9': 'field_9', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_name': 'display_name', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_Hipper_4.set('fieldAliases', {'fid': 'fid', 'nazwa': 'nazwa', 'województwo': 'województwo', 'kod pocztowy': 'kod pocztowy', 'adres': 'adres', 'powierzchnia sprzedaży': 'powierzchnia sprzedaży', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_name': 'display_name', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_Szop_5.set('fieldAliases', {'fid': 'fid', 'nazwa': 'nazwa', 'województwo': 'województwo', 'kod pocztowy': 'kod pocztowy', 'adres': 'adres', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_name': 'display_name', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_OBI_6.set('fieldAliases', {'fid': 'fid', 'chain_name': 'chain_name', 'adres': 'adres', 'city': 'city', 'zip': 'zip', 'adres_1': 'adres_1', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_name': 'display_name', 'category': 'category', 'type': 'type', 'latlong': 'latlong', 'x': 'x', 'y': 'y', });
lyr_MerkuryMarket_7.set('fieldAliases', {'fid': 'fid', 'nazwa': 'nazwa', 'województwo': 'województwo', 'kod pocztowy': 'kod pocztowy', 'Ades': 'Ades', 'powierzchnia sprzedaży': 'powierzchnia sprzedaży', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_name': 'display_name', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_Pszczka_8.set('fieldAliases', {'fid': 'fid', 'nazwa': 'nazwa', 'województwo': 'województwo', 'kod pocztowy': 'kod pocztowy', 'adres': 'adres', 'powierzchnia sprzedaży': 'powierzchnia sprzedaży', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_name': 'display_name', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_Jula_9.set('fieldAliases', {'fid': 'fid', 'nazwa': 'nazwa', 'województwo': 'województwo', 'kod pocztowy': 'kod pocztowy', 'adres': 'adres', 'powierzchnia sprzedaży': 'powierzchnia sprzedaży', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_name': 'display_name', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_LeroyMerlin_10.set('fieldAliases', {'fid': 'fid', 'format': 'format', 'rodzaj': 'rodzaj', 'województwo': 'województwo', 'kod pocztowy': 'kod pocztowy', 'adres': 'adres', 'powierzchnia sprzedaży': 'powierzchnia sprzedaży', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_name': 'display_name', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_CastoramaSmart_11.set('fieldAliases', {'fid': 'fid', 'format': 'format', 'województwo': 'województwo', 'kod pocztowy': 'kod pocztowy', 'adres': 'adres', 'powierzchnia sprzedaży': 'powierzchnia sprzedaży', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_name': 'display_name', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_Castorama_12.set('fieldAliases', {'fid': 'fid', 'format': 'format', 'województwo': 'województwo', 'kod pocztowy': 'kod pocztowy', 'Adres': 'Adres', 'powierzchnia sprzedaży': 'powierzchnia sprzedaży', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_name': 'display_name', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_PSBMrwka_13.set('fieldAliases', {'fid': 'fid', 'name': 'name', 'format': 'format', 'województwo': 'województwo', 'kod pocztowy': 'kod pocztowy', 'Adres': 'Adres', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_name': 'display_name', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_MrwkiExpress_14.set('fieldAliases', {'fid': 'fid', 'nazwa': 'nazwa', 'województwo': 'województwo', 'kod pocztowy': 'kod pocztowy', 'adres': 'adres', 'otwarcie': 'otwarcie', 'powierzchnia sprzedaży': 'powierzchnia sprzedaży', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_name': 'display_name', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_MrwkaMini_15.set('fieldAliases', {'fid': 'fid', 'nazwa': 'nazwa', 'województwo': 'województwo', 'kod pocztowy': 'kod pocztowy', 'adres': 'adres', 'otwarcie': 'otwarcie', 'powierzchnia sprzedaży': 'powierzchnia sprzedaży', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_name': 'display_name', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_Mrwka_16.set('fieldAliases', {'fid': 'fid', 'nazwa': 'nazwa', 'województwo': 'województwo', 'kod pocztowy': 'kod pocztowy', 'adres': 'adres', 'otwarcie': 'otwarcie', 'powierzchnia sprzedaży': 'powierzchnia sprzedaży', 'result_num': 'result_num', 'osm_id': 'osm_id', 'display_name': 'display_name', 'category': 'category', 'type': 'type', 'latlong': 'latlong', });
lyr_BricoMarche_17.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'id_pdv': 'Numer PDV', 'adr_city': 'Miasto', 'com_name': 'Nazwa spółki', 'adr_street': 'Ulica', 'adr_postcode': 'Kod pocztowy', 'adr_woj': 'Województwo', 'com_adh': 'Adheron spółki', 'com_reg': 'Region', 'com_warehouse': 'Skład budowlany', 'com_nip': 'NIP', 'sale_area': 'Powierzchnia sprzedaży (Archiwalna)', 'idPRNG': 'idPRNG', 'n_id_ter': 'n_id_ter', 'adm_gmi': 'Gmina', 'adm_pow': 'Powiat', 'adm_woj': 'Województwo (2)', 'loc_seg': 'Segment demograficzny', 'loc_format': 'Format sklepu', 'loc_type': 'Typ lokalizacji', 'ogrzewana': 'Powierzchnia ogrzewana', 'area_a': 'area_a', 'area_sale_room': 'area_sale_room', 'Powierzchnia handlowa zewnętrzna sezonowa (Typ B)': 'Powierzchnia handlowa zewnętrzna sezonowa (Typ B)', 'Ilość kas fiskalnych w sklepie (loc_checkout)': 'Ilość kas fiskalnych w sklepie (loc_checkout)', 'Ogród (Całość z uwzglednieniem Cieniownik oraz namioty)': 'Ogród (Całość z uwzglednieniem Cieniownik oraz namioty)', 'powierzchnia całkowita handlowa (loc_retail_area_all)': 'Powierzchnia zewnętrzna', 'loc_bricomat': 'Bricomat', 'loc_parcel': 'Paczkomat inny', 'loc_im': 'Rynek Muszkieterów', 'loc_comp': 'Szyld komplementarny', 'loc_petrol': 'Stacja paliw', 'loc_carwash': 'Myjnia samochodowa', 'dem_20': 'Mieszkańcy strefy 20 minut', 'iso_20_OBI_count': 'Sklepy OBI w strefie', 'iso_20_OBI_area': 'Powierzchnia sklepów OBI w strefie', 'iso_20_LM_count': 'Sklepy Leroy Merlin w strefie', 'iso_20_LM_area': 'Powierzchnia sklepów Leroy Merlin w strefie', 'iso_20_CASTO_count': 'Sklepy Castoramy w strefie', 'iso_20_CASTO_area': 'Powierzchnia sklepów Castorama w strefie', 'iso_20_BrMAN_count': 'Sklepy Bricoman w strefie', 'iso_20_BrMAN_sum': 'Powierzchnia sklepów BricoMan w strefie', 'iso_20_BrDEPO_count': 'Sklepy BricoDepot w strefie', 'iso_20_BrDEPO_sum': 'Powierzchnia sklepów BricoDepot w strefie', 'bm_shops_20': 'Sklepy BM w strefie', 'bm_area_20': 'Powierzchnia sklepów BM w strefie', 'bm_count_20': 'Liczba sklepów BM w strefie', 'x_wgs84': 'x_wgs84', 'y_wgs84': 'y_wgs84', 'x': 'x', 'y': 'y', });
lyr_Greinplast_2.set('fieldImages', {'fid': 'TextEdit', 'nazwa': 'TextEdit', 'województwo': 'TextEdit', 'kod pocztowy': 'TextEdit', 'adres': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_name': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_Patio_3.set('fieldImages', {'fid': 'TextEdit', 'nazwa': 'TextEdit', 'województwo': 'TextEdit', 'kod pocztowy': 'TextEdit', 'adres': 'TextEdit', 'powierzchnia': 'TextEdit', 'field_6': 'TextEdit', 'field_7': 'TextEdit', 'field_8': 'TextEdit', 'field_9': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_name': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_Hipper_4.set('fieldImages', {'fid': 'TextEdit', 'nazwa': 'TextEdit', 'województwo': 'TextEdit', 'kod pocztowy': 'TextEdit', 'adres': 'TextEdit', 'powierzchnia sprzedaży': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_name': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_Szop_5.set('fieldImages', {'fid': 'TextEdit', 'nazwa': 'TextEdit', 'województwo': 'TextEdit', 'kod pocztowy': 'TextEdit', 'adres': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_name': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_OBI_6.set('fieldImages', {'fid': 'TextEdit', 'chain_name': 'TextEdit', 'adres': 'TextEdit', 'city': 'TextEdit', 'zip': 'TextEdit', 'adres_1': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_name': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', 'x': 'TextEdit', 'y': 'TextEdit', });
lyr_MerkuryMarket_7.set('fieldImages', {'fid': 'TextEdit', 'nazwa': 'TextEdit', 'województwo': 'TextEdit', 'kod pocztowy': 'TextEdit', 'Ades': 'TextEdit', 'powierzchnia sprzedaży': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_name': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_Pszczka_8.set('fieldImages', {'fid': 'TextEdit', 'nazwa': 'TextEdit', 'województwo': 'TextEdit', 'kod pocztowy': 'TextEdit', 'adres': 'TextEdit', 'powierzchnia sprzedaży': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_name': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_Jula_9.set('fieldImages', {'fid': 'TextEdit', 'nazwa': 'TextEdit', 'województwo': 'TextEdit', 'kod pocztowy': 'TextEdit', 'adres': 'TextEdit', 'powierzchnia sprzedaży': 'Range', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_name': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_LeroyMerlin_10.set('fieldImages', {'fid': 'TextEdit', 'format': 'TextEdit', 'rodzaj': 'TextEdit', 'województwo': 'TextEdit', 'kod pocztowy': 'TextEdit', 'adres': 'TextEdit', 'powierzchnia sprzedaży': 'Range', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_name': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_CastoramaSmart_11.set('fieldImages', {'fid': 'TextEdit', 'format': 'TextEdit', 'województwo': 'TextEdit', 'kod pocztowy': 'TextEdit', 'adres': 'TextEdit', 'powierzchnia sprzedaży': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_name': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_Castorama_12.set('fieldImages', {'fid': 'TextEdit', 'format': 'TextEdit', 'województwo': 'TextEdit', 'kod pocztowy': 'TextEdit', 'Adres': 'TextEdit', 'powierzchnia sprzedaży': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_name': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_PSBMrwka_13.set('fieldImages', {'fid': 'TextEdit', 'name': 'TextEdit', 'format': 'TextEdit', 'województwo': 'TextEdit', 'kod pocztowy': 'TextEdit', 'Adres': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_name': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_MrwkiExpress_14.set('fieldImages', {'fid': 'TextEdit', 'nazwa': 'TextEdit', 'województwo': 'TextEdit', 'kod pocztowy': 'TextEdit', 'adres': 'TextEdit', 'otwarcie': 'TextEdit', 'powierzchnia sprzedaży': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_name': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_MrwkaMini_15.set('fieldImages', {'fid': 'TextEdit', 'nazwa': 'TextEdit', 'województwo': 'TextEdit', 'kod pocztowy': 'TextEdit', 'adres': 'TextEdit', 'otwarcie': 'TextEdit', 'powierzchnia sprzedaży': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_name': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_Mrwka_16.set('fieldImages', {'fid': 'TextEdit', 'nazwa': 'TextEdit', 'województwo': 'TextEdit', 'kod pocztowy': 'TextEdit', 'adres': 'TextEdit', 'otwarcie': 'TextEdit', 'powierzchnia sprzedaży': 'TextEdit', 'result_num': 'TextEdit', 'osm_id': 'TextEdit', 'display_name': 'TextEdit', 'category': 'TextEdit', 'type': 'TextEdit', 'latlong': 'TextEdit', });
lyr_BricoMarche_17.set('fieldImages', {'fid': 'TextEdit', 'id': 'Range', 'id_pdv': 'TextEdit', 'adr_city': 'TextEdit', 'com_name': 'TextEdit', 'adr_street': 'TextEdit', 'adr_postcode': 'TextEdit', 'adr_woj': 'TextEdit', 'com_adh': 'TextEdit', 'com_reg': 'TextEdit', 'com_warehouse': 'TextEdit', 'com_nip': 'TextEdit', 'sale_area': 'Range', 'idPRNG': 'Range', 'n_id_ter': 'TextEdit', 'adm_gmi': 'TextEdit', 'adm_pow': 'TextEdit', 'adm_woj': 'TextEdit', 'loc_seg': 'TextEdit', 'loc_format': 'TextEdit', 'loc_type': 'TextEdit', 'ogrzewana': 'Range', 'area_a': 'Range', 'area_sale_room': 'TextEdit', 'Powierzchnia handlowa zewnętrzna sezonowa (Typ B)': 'TextEdit', 'Ilość kas fiskalnych w sklepie (loc_checkout)': 'Range', 'Ogród (Całość z uwzglednieniem Cieniownik oraz namioty)': 'TextEdit', 'powierzchnia całkowita handlowa (loc_retail_area_all)': 'TextEdit', 'loc_bricomat': 'TextEdit', 'loc_parcel': 'TextEdit', 'loc_im': 'TextEdit', 'loc_comp': 'TextEdit', 'loc_petrol': 'TextEdit', 'loc_carwash': 'TextEdit', 'dem_20': 'TextEdit', 'iso_20_OBI_count': 'Range', 'iso_20_OBI_area': 'Range', 'iso_20_LM_count': 'Range', 'iso_20_LM_area': 'Range', 'iso_20_CASTO_count': 'Range', 'iso_20_CASTO_area': 'Range', 'iso_20_BrMAN_count': 'Range', 'iso_20_BrMAN_sum': 'Range', 'iso_20_BrDEPO_count': 'Range', 'iso_20_BrDEPO_sum': 'Range', 'bm_shops_20': 'TextEdit', 'bm_area_20': 'Range', 'bm_count_20': 'Range', 'x_wgs84': 'TextEdit', 'y_wgs84': 'TextEdit', 'x': 'TextEdit', 'y': 'TextEdit', });
lyr_Greinplast_2.set('fieldLabels', {'fid': 'hidden field', 'nazwa': 'inline label - visible with data', 'województwo': 'inline label - visible with data', 'kod pocztowy': 'inline label - visible with data', 'adres': 'inline label - visible with data', 'result_num': 'hidden field', 'osm_id': 'hidden field', 'display_name': 'no label', 'category': 'hidden field', 'type': 'hidden field', 'latlong': 'no label', });
lyr_Patio_3.set('fieldLabels', {'fid': 'hidden field', 'nazwa': 'inline label - visible with data', 'województwo': 'inline label - visible with data', 'kod pocztowy': 'inline label - visible with data', 'adres': 'inline label - visible with data', 'powierzchnia': 'inline label - visible with data', 'field_6': 'hidden field', 'field_7': 'hidden field', 'field_8': 'hidden field', 'field_9': 'hidden field', 'result_num': 'hidden field', 'osm_id': 'hidden field', 'display_name': 'no label', 'category': 'hidden field', 'type': 'hidden field', 'latlong': 'no label', });
lyr_Hipper_4.set('fieldLabels', {'fid': 'hidden field', 'nazwa': 'inline label - visible with data', 'województwo': 'inline label - visible with data', 'kod pocztowy': 'inline label - visible with data', 'adres': 'inline label - visible with data', 'powierzchnia sprzedaży': 'no label', 'result_num': 'hidden field', 'osm_id': 'hidden field', 'display_name': 'no label', 'category': 'hidden field', 'type': 'hidden field', 'latlong': 'no label', });
lyr_Szop_5.set('fieldLabels', {'fid': 'hidden field', 'nazwa': 'inline label - visible with data', 'województwo': 'inline label - visible with data', 'kod pocztowy': 'inline label - visible with data', 'adres': 'inline label - visible with data', 'result_num': 'hidden field', 'osm_id': 'hidden field', 'display_name': 'no label', 'category': 'hidden field', 'type': 'hidden field', 'latlong': 'no label', });
lyr_OBI_6.set('fieldLabels', {'fid': 'no label', 'chain_name': 'no label', 'adres': 'no label', 'city': 'no label', 'zip': 'no label', 'adres_1': 'no label', 'result_num': 'no label', 'osm_id': 'no label', 'display_name': 'no label', 'category': 'no label', 'type': 'no label', 'latlong': 'no label', 'x': 'no label', 'y': 'no label', });
lyr_MerkuryMarket_7.set('fieldLabels', {'fid': 'hidden field', 'nazwa': 'inline label - visible with data', 'województwo': 'inline label - visible with data', 'kod pocztowy': 'inline label - visible with data', 'Ades': 'inline label - visible with data', 'powierzchnia sprzedaży': 'no label', 'result_num': 'hidden field', 'osm_id': 'hidden field', 'display_name': 'no label', 'category': 'hidden field', 'type': 'hidden field', 'latlong': 'no label', });
lyr_Pszczka_8.set('fieldLabels', {'fid': 'hidden field', 'nazwa': 'inline label - visible with data', 'województwo': 'inline label - visible with data', 'kod pocztowy': 'inline label - visible with data', 'adres': 'inline label - visible with data', 'powierzchnia sprzedaży': 'no label', 'result_num': 'hidden field', 'osm_id': 'hidden field', 'display_name': 'no label', 'category': 'hidden field', 'type': 'hidden field', 'latlong': 'no label', });
lyr_Jula_9.set('fieldLabels', {'fid': 'hidden field', 'nazwa': 'inline label - visible with data', 'województwo': 'inline label - visible with data', 'kod pocztowy': 'inline label - visible with data', 'adres': 'inline label - visible with data', 'powierzchnia sprzedaży': 'no label', 'result_num': 'hidden field', 'osm_id': 'hidden field', 'display_name': 'no label', 'category': 'hidden field', 'type': 'hidden field', 'latlong': 'no label', });
lyr_LeroyMerlin_10.set('fieldLabels', {'fid': 'hidden field', 'format': 'inline label - visible with data', 'rodzaj': 'inline label - visible with data', 'województwo': 'inline label - visible with data', 'kod pocztowy': 'inline label - visible with data', 'adres': 'inline label - visible with data', 'powierzchnia sprzedaży': 'inline label - visible with data', 'result_num': 'hidden field', 'osm_id': 'hidden field', 'display_name': 'no label', 'category': 'hidden field', 'type': 'hidden field', 'latlong': 'no label', });
lyr_CastoramaSmart_11.set('fieldLabels', {'fid': 'hidden field', 'format': 'inline label - visible with data', 'województwo': 'inline label - visible with data', 'kod pocztowy': 'inline label - visible with data', 'adres': 'inline label - visible with data', 'powierzchnia sprzedaży': 'inline label - always visible', 'result_num': 'hidden field', 'osm_id': 'hidden field', 'display_name': 'no label', 'category': 'hidden field', 'type': 'hidden field', 'latlong': 'no label', });
lyr_Castorama_12.set('fieldLabels', {'fid': 'hidden field', 'format': 'inline label - visible with data', 'województwo': 'inline label - visible with data', 'kod pocztowy': 'inline label - visible with data', 'Adres': 'inline label - visible with data', 'powierzchnia sprzedaży': 'inline label - always visible', 'result_num': 'hidden field', 'osm_id': 'hidden field', 'display_name': 'no label', 'category': 'hidden field', 'type': 'hidden field', 'latlong': 'no label', });
lyr_PSBMrwka_13.set('fieldLabels', {'fid': 'hidden field', 'name': 'inline label - visible with data', 'format': 'inline label - visible with data', 'województwo': 'inline label - visible with data', 'kod pocztowy': 'inline label - visible with data', 'Adres': 'inline label - visible with data', 'result_num': 'hidden field', 'osm_id': 'hidden field', 'display_name': 'no label', 'category': 'hidden field', 'type': 'hidden field', 'latlong': 'no label', });
lyr_MrwkiExpress_14.set('fieldLabels', {'fid': 'hidden field', 'nazwa': 'inline label - visible with data', 'województwo': 'inline label - visible with data', 'kod pocztowy': 'inline label - visible with data', 'adres': 'inline label - visible with data', 'otwarcie': 'inline label - visible with data', 'powierzchnia sprzedaży': 'no label', 'result_num': 'hidden field', 'osm_id': 'hidden field', 'display_name': 'no label', 'category': 'hidden field', 'type': 'hidden field', 'latlong': 'no label', });
lyr_MrwkaMini_15.set('fieldLabels', {'fid': 'hidden field', 'nazwa': 'inline label - visible with data', 'województwo': 'inline label - visible with data', 'kod pocztowy': 'inline label - visible with data', 'adres': 'inline label - visible with data', 'otwarcie': 'inline label - visible with data', 'powierzchnia sprzedaży': 'no label', 'result_num': 'hidden field', 'osm_id': 'hidden field', 'display_name': 'no label', 'category': 'hidden field', 'type': 'hidden field', 'latlong': 'no label', });
lyr_Mrwka_16.set('fieldLabels', {'fid': 'hidden field', 'nazwa': 'inline label - visible with data', 'województwo': 'inline label - visible with data', 'kod pocztowy': 'inline label - visible with data', 'adres': 'inline label - visible with data', 'otwarcie': 'inline label - visible with data', 'powierzchnia sprzedaży': 'inline label - always visible', 'result_num': 'hidden field', 'osm_id': 'inline label - visible with data', 'display_name': 'no label', 'category': 'hidden field', 'type': 'hidden field', 'latlong': 'no label', });
lyr_BricoMarche_17.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'id_pdv': 'hidden field', 'adr_city': 'no label', 'com_name': 'no label', 'adr_street': 'no label', 'adr_postcode': 'no label', 'adr_woj': 'no label', 'com_adh': 'no label', 'com_reg': 'no label', 'com_warehouse': 'hidden field', 'com_nip': 'hidden field', 'sale_area': 'inline label - visible with data', 'idPRNG': 'hidden field', 'n_id_ter': 'hidden field', 'adm_gmi': 'no label', 'adm_pow': 'no label', 'adm_woj': 'no label', 'loc_seg': 'hidden field', 'loc_format': 'hidden field', 'loc_type': 'hidden field', 'ogrzewana': 'hidden field', 'area_a': 'hidden field', 'area_sale_room': 'hidden field', 'Powierzchnia handlowa zewnętrzna sezonowa (Typ B)': 'hidden field', 'Ilość kas fiskalnych w sklepie (loc_checkout)': 'hidden field', 'Ogród (Całość z uwzglednieniem Cieniownik oraz namioty)': 'hidden field', 'powierzchnia całkowita handlowa (loc_retail_area_all)': 'hidden field', 'loc_bricomat': 'hidden field', 'loc_parcel': 'hidden field', 'loc_im': 'hidden field', 'loc_comp': 'hidden field', 'loc_petrol': 'hidden field', 'loc_carwash': 'hidden field', 'dem_20': 'hidden field', 'iso_20_OBI_count': 'hidden field', 'iso_20_OBI_area': 'hidden field', 'iso_20_LM_count': 'hidden field', 'iso_20_LM_area': 'hidden field', 'iso_20_CASTO_count': 'hidden field', 'iso_20_CASTO_area': 'hidden field', 'iso_20_BrMAN_count': 'hidden field', 'iso_20_BrMAN_sum': 'hidden field', 'iso_20_BrDEPO_count': 'hidden field', 'iso_20_BrDEPO_sum': 'hidden field', 'bm_shops_20': 'hidden field', 'bm_area_20': 'hidden field', 'bm_count_20': 'hidden field', 'x_wgs84': 'hidden field', 'y_wgs84': 'hidden field', 'x': 'hidden field', 'y': 'hidden field', });
lyr_BricoMarche_17.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});