export type LicensedEditorialPhoto = {
  path: string;
  alt: string;
  credit: string;
  source: string;
  license: string;
  title?: string;
};

// Every image was checked against its source page and visual subject.
// Archive/illustration wording prevents an older photo from being read as the reported event.
const photos: Record<string, LicensedEditorialPhoto> = {
  "archive-mamou-circulation": {
    "path": "/images/editorial-licensed/archive-mamou-circulation.jpg",
    "alt": "Circulation sur la route commerciale de Mamou (archive, hors du carrefour cité)",
    "credit": "Ousmane Diallo OsmanLeo · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Embouteillage_dans_la_Route_Commercial_de_Mamou_Ville_1.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Embouteillage dans la Route Commercial de Mamou Ville 1.jpg"
  },
  "archive-fleuve-senegal": {
    "path": "/images/editorial-licensed/archive-fleuve-senegal.jpg",
    "alt": "Traversée du fleuve Sénégal à Rosso, entre le Sénégal et la Mauritanie (archive, hors sommet de l’OMVS)",
    "credit": "WILLAV-FR · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:WL-S%C3%A9n%C3%A9gal-Rosso-Travers%C3%A9e_du_fleuve_S%C3%A9n%C3%A9gal.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:WL-Sénégal-Rosso-Traversée du fleuve Sénégal.jpg"
  },
  "archive-percussion-guinee": {
    "path": "/images/editorial-licensed/archive-percussion-guinee.jpg",
    "alt": "Entretien avec une troupe de percussion en Guinée (archive, hors salon professionnel)",
    "credit": "MoussaFernandez · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:L%27entretient_de_la_troupe_F%C3%A8n%C3%A8_Percussion_avec_la_directrice_g%C3%A9n%C3%A9rale_du_fond_d%27appui_%C3%A0_l%27entreprenariat_f%C3%A9minin_01.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:L'entretient de la troupe Fènè Percussion avec la directrice générale du fond d'appui à l'entreprenariat féminin 01.jpg"
  },
  "archive-relief-mamou": {
    "path": "/images/editorial-licensed/archive-relief-mamou.jpg",
    "alt": "Paysage des hauteurs de Mamou (illustration géographique, hors épisode de froid)",
    "credit": "Aboubacarkhoraa · CC0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Nature_a_Mamou.jpg",
    "license": "CC0",
    "title": "File:Nature a Mamou.jpg"
  },
  "archive-micro-musique": {
    "path": "/images/editorial-licensed/archive-micro-musique.jpg",
    "alt": "Microphone de scène (illustration, hors cérémonie)",
    "credit": "E bailey · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Shure_SM57_microphone.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Shure SM57 microphone.jpg"
  },
  "archive-champ-guinee": {
    "path": "/images/editorial-licensed/archive-champ-guinee.jpg",
    "alt": "Travail agricole en Guinée (archive, hors projet financé)",
    "credit": "Issiaga0 · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Femme_au_champ_en_Guin%C3%A9e.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Femme au champ en Guinée.jpg"
  },
  "archive-palais-ouest": {
    "path": "/images/editorial-licensed/archive-palais-ouest.jpg",
    "alt": "Palais du peuple à Conakry, vu de l’ouest (archive)",
    "credit": "Aboubacarkhoraa · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Palais_du_peuple_Conakry.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Palais du peuple Conakry.jpg"
  },
  "archive-solaire": {
    "path": "/images/editorial-licensed/archive-solaire.jpg",
    "alt": "Installation de panneaux photovoltaïques (illustration, hors salon de Conakry)",
    "credit": "Mousdalifa · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Afrique_en_plein_expansion_avec_le_solaire_Energie_R.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Afrique en plein expansion avec le solaire Energie R.jpg"
  },
  "archive-mentorat": {
    "path": "/images/editorial-licensed/archive-mentorat.jpg",
    "alt": "Mentorat entre contributeurs de Wikipédia à Kolkata, en Inde (illustration, hors association guinéenne)",
    "credit": "Sumita Roy Dutta · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Senior_editor_mentoring_junior_editor.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Senior editor mentoring junior editor.jpg"
  },
  "archive-universite-bruxelles": {
    "path": "/images/editorial-licensed/archive-universite-bruxelles.jpg",
    "alt": "Entrée d’un auditoire de l’Université libre de Bruxelles, en Belgique (archive, hors activités de l’association)",
    "credit": "Dattas · CC BY-SA 3.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:B%C3%A2timent_d%27entr%C3%A9e_-_auditoire_Janson_-_cr%C3%A9dits_David_Attas.jpg",
    "license": "CC BY-SA 3.0",
    "title": "File:Bâtiment d'entrée - auditoire Janson - crédits David Attas.jpg"
  },
  "archive-conakry-vue": {
    "path": "/images/editorial-licensed/archive-conakry-vue.jpg",
    "alt": "Vue de Conakry, ville hôte du sommet (archive, hors conférences)",
    "credit": "Alpha hmd · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Un_aper%C3%A7u_de_la_ville_de_conakry.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Un aperçu de la ville de conakry.jpg"
  },
  "archive-syli-can": {
    "path": "/images/editorial-licensed/archive-syli-can.jpg",
    "alt": "Le Syli national avant son huitième de finale de la CAN en janvier 2024 (archive, hors sélection annoncée)",
    "credit": "Fédération Guinéenne Football · Public domain · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:24A2DL_(53494653775).jpg",
    "license": "Public domain",
    "title": "File:24A2DL (53494653775).jpg"
  },
  "archive-palais-entree": {
    "path": "/images/editorial-licensed/archive-palais-entree.jpg",
    "alt": "Entrée principale du Palais du peuple à Conakry (archive)",
    "credit": "Aboubacarkhoraa · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Entre_principal_du_palais_du_peuple_conakry.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Entre principal du palais du peuple conakry.jpg"
  },
  "archive-finale-can": {
    "path": "/images/editorial-licensed/archive-finale-can.jpg",
    "alt": "Finale de la Coupe d’Afrique des nations en 2015, Côte d’Ivoire–Ghana (archive)",
    "credit": "Ben Sutherland · CC BY 2.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Acon_final_2015_(16328813238).jpg",
    "license": "CC BY 2.0",
    "title": "File:Acon final 2015 (16328813238).jpg"
  },
  "archive-guilab": {
    "path": "/images/editorial-licensed/archive-guilab.jpg",
    "alt": "Station d’atterrissement du câble sous-marin à Conakry (archive)",
    "credit": "Conie Ly · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Station_GUILAB.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Station GUILAB.jpg"
  },
  "archive-spectacle-guinee": {
    "path": "/images/editorial-licensed/archive-spectacle-guinee.jpg",
    "alt": "Spectacle de musique et de danse en Guinée (archive, illustration du secteur culturel)",
    "credit": "MoussaFernandez · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Spectacle_Com%C3%A9die_musicale_du_Centre_Tyabala_%C3%89cole_Fula_Flute_de_Guin%C3%A9e_au_CCFG_02.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Spectacle Comédie musicale du Centre Tyabala École Fula Flute de Guinée au CCFG 02.jpg"
  },
  "archive-supporteurs-nongo": {
    "path": "/images/editorial-licensed/archive-supporteurs-nongo.jpg",
    "alt": "Public du Syli au stade de Nongo (archive, hors élection fédérale)",
    "credit": "Aboubacarkhoraa · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Supporteur_du_syli.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Supporteur du syli.jpg"
  },
  "archive-ville-labe": {
    "path": "/images/editorial-licensed/archive-ville-labe.jpg",
    "alt": "Vue de Labé, l’une des villes concernées par la réforme judiciaire (archive)",
    "credit": "Nicolas Martin · CC BY 2.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Ville_de_Lab%C3%A9.jpg",
    "license": "CC BY 2.0",
    "title": "File:Ville de Labé.jpg"
  },
  "archive-commerce-bossou": {
    "path": "/images/editorial-licensed/archive-commerce-bossou.jpg",
    "alt": "Étals du marché de Bossou, en Guinée (illustration, sans lien avec les bénéficiaires)",
    "credit": "Aboubacarkhoraa · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:March%C3%A9_de_Bossou_02.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Marché de Bossou 02.jpg"
  },
  "archive-laboratoire-informatique": {
    "path": "/images/editorial-licensed/archive-laboratoire-informatique.jpg",
    "alt": "Salle informatique de l’AIUB au Bangladesh (illustration, hors programme guinéen)",
    "credit": "SADMAN4848 · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:AIUB_Computer_Lab.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:AIUB Computer Lab.jpg"
  },
  "archive-palais-esplanade": {
    "path": "/images/editorial-licensed/archive-palais-esplanade.jpg",
    "alt": "Esplanade du Palais du peuple à Conakry (archive, hors séance de rentrée)",
    "credit": "Aboubacarkhoraa · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Palais_du_peuple_de_la_Guin%C3%A9e.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Palais du peuple de la Guinée.jpg"
  },
  "archive-banque-mondiale": {
    "path": "/images/editorial-licensed/archive-banque-mondiale.jpg",
    "alt": "Siège du Groupe de la Banque mondiale à Washington (archive)",
    "credit": "ajay suresh · CC BY 2.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:The_World_Bank_Group_(53844804648).jpg",
    "license": "CC BY 2.0",
    "title": "File:The World Bank Group (53844804648).jpg"
  },
  "archive-eau-bouteille": {
    "path": "/images/editorial-licensed/archive-eau-bouteille.jpg",
    "alt": "Bouteille d’eau en plastique (illustration, hors marques concernées)",
    "credit": "H.A.W.C 101 · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Bottled_water.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Bottled water.jpg"
  },
  "archive-guirassy": {
    "path": "/images/editorial-licensed/archive-guirassy.jpg",
    "alt": "Serhou Guirassy sous les couleurs de la Guinée en 2024 (archive, hors match contre le Kenya)",
    "credit": "feguifoot · Public domain · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Serhou_Guirassy_2024_(cropped).jpg",
    "license": "Public domain",
    "title": "File:Serhou Guirassy 2024 (cropped).jpg"
  },
  "archive-bcrg": {
    "path": "/images/editorial-licensed/archive-bcrg.jpg",
    "alt": "Banque centrale de la République de Guinée (archive)",
    "credit": "Lancine.koufantoh.fofana · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:%DF%96%DF%8C%DF%AC%DF%A3%DF%8D%DF%AB_%DF%9E%DF%8A%DF%B2%DF%93%DF%8D%DF%B2_%DF%95%DF%8A%DF%B2%DF%93%DF%8A%DF%B2_%DF%9C%DF%8D%DF%93%DF%8F%DF%B2.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:ߖߌ߬ߣߍ߫ ߞߊ߲ߓߍ߲ ߕߊ߲ߓߊ߲ ߜߍߓߏ߲.jpg"
  },
  "archive-syli-ghana": {
    "path": "/images/editorial-licensed/archive-syli-ghana.jpg",
    "alt": "Le Ghana et la Guinée à la CAN 2015 (archive, hors match contre l’Afrique du Sud)",
    "credit": "Ben Sutherland · CC BY 2.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:ACON_2015_GHA_GUI_(16487001086).jpg",
    "license": "CC BY 2.0",
    "title": "File:ACON 2015 GHA GUI (16487001086).jpg"
  },
  "archive-sekou-toure": {
    "path": "/images/editorial-licensed/archive-sekou-toure.jpg",
    "alt": "Ahmed Sékou Touré en 1962, quatre ans après le référendum de 1958 (archive)",
    "credit": "Robert Knudsen · John F. Kennedy Presidential Library and Museum · Public domain · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Ahmed_Seko%C3%BA_in_1962_at_White_House_cropped.jpg",
    "license": "Public domain",
    "title": "File:Ahmed Sekoú in 1962 at White House cropped.jpg"
  },
  "archive-administration-kindia": {
    "path": "/images/editorial-licensed/archive-administration-kindia.jpg",
    "alt": "Direction préfectorale de la santé à Kindia, en Guinée (illustration, hors concours)",
    "credit": "Sayd224 · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Direction_R%C3%A9gionale_de_sant%C3%A9_kindia.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Direction Régionale de santé kindia.jpg"
  },
  "archive-syli-archive": {
    "path": "/images/editorial-licensed/archive-syli-archive.jpg",
    "alt": "Issiaga Sylla avec le Syli à la CAN 2023, disputée en 2024 (archive, hors liste annoncée)",
    "credit": "Mamadou Saliou Barry - Fédération Guinéenne de Football · CC0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Issiaga_Sylla1.jpg",
    "license": "CC0",
    "title": "File:Issiaga Sylla1.jpg"
  },
  "archive-commerce-enta": {
    "path": "/images/editorial-licensed/archive-commerce-enta.jpg",
    "alt": "Commerces au rond-point d’Enta, à Conakry (illustration, hors opération de collecte)",
    "credit": "Ousmane Diallo OsmanLeo · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Rond_Point_Enta_March%C3%A9.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Rond Point Enta Marché.jpg"
  },
  "archive-denrees": {
    "path": "/images/editorial-licensed/archive-denrees.jpg",
    "alt": "Avocats et condiments sur un marché de Guinée (illustration, hors entrepôt)",
    "credit": "Sanoussydiall · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Au_march%C3%A9_avocat_et_condiments.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Au marché avocat et condiments.jpg"
  },
  "archive-salle-handball": {
    "path": "/images/editorial-licensed/archive-salle-handball.jpg",
    "alt": "Terrain de handball aux Jeux de Rio en 2016 (archive, hors compétition guinéenne)",
    "credit": "Leandro Neumann Ciuffo from Rio de Janeiro, Brazil · CC BY 2.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Rio_2016_-_Handebol_(28708658412).jpg",
    "license": "CC BY 2.0",
    "title": "File:Rio 2016 - Handebol (28708658412).jpg"
  },
  "archive-conakry-rue": {
    "path": "/images/editorial-licensed/archive-conakry-rue.jpg",
    "alt": "Vue d’une rue de Conakry (illustration, hors contrôle des pensions)",
    "credit": "Johannes Noppen · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Conakry_streets.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Conakry streets.jpg"
  },
  "archive-mairie-kassa": {
    "path": "/images/editorial-licensed/archive-mairie-kassa.jpg",
    "alt": "Mairie de Kassa, en Guinée (illustration, hors liste des établissements évalués)",
    "credit": "Maimouna224 · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Mairie_de_Kassa.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Mairie de Kassa.jpg"
  },
  "archive-pollution-plastique": {
    "path": "/images/editorial-licensed/archive-pollution-plastique.jpg",
    "alt": "Bouteille en plastique abandonnée dans l’eau (illustration)",
    "credit": "Shixart1985 · CC BY 2.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Plastic_bottle_in_water_among_leaves_and_rocks_in_a_natural_setting_during_daytime.jpg",
    "license": "CC BY 2.0",
    "title": "File:Plastic bottle in water among leaves and rocks in a natural setting during daytime.jpg"
  },
  "archive-photographe-guinee": {
    "path": "/images/editorial-licensed/archive-photographe-guinee.jpg",
    "alt": "Photographe guinéenne au travail (archive, hors remise des prix)",
    "credit": "Aboubacarkhoraa · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Photographe_guin%C3%A9enne.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Photographe guinéenne.jpg"
  },
  "archive-ecole-fotoba": {
    "path": "/images/editorial-licensed/archive-ecole-fotoba.jpg",
    "alt": "École primaire de Fotoba, en Guinée (archive)",
    "credit": "BAMBOUGUINEE · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:%C3%89cole_primaire_Christian_Begu%C3%A9_de_Fotoba_(Guin%C3%A9e)._Cette_premi%C3%A8re_%C3%A9cole_primaire_de_Conakry_f%C3%BBt_construite_1905.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:École primaire Christian Begué de Fotoba (Guinée). Cette première école primaire de Conakry fût construite 1905.jpg"
  },
  "archive-microphone-chant": {
    "path": "/images/editorial-licensed/archive-microphone-chant.jpg",
    "alt": "Microphone de chant (illustration, hors prestation de l’artiste)",
    "credit": "Holger.Ellgaard · CC BY-SA 3.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Shure_mikrofon_55S.jpg",
    "license": "CC BY-SA 3.0",
    "title": "File:Shure mikrofon 55S.jpg"
  },
  "archive-hopital-conakry": {
    "path": "/images/editorial-licensed/archive-hopital-conakry.jpg",
    "alt": "Hôpital sino-guinéen de Conakry (archive, hors conférence)",
    "credit": "Aboubacarkhoraa · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:H%C3%B4pital_sino-guin%C3%A9en_de_Cnry.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Hôpital sino-guinéen de Cnry.jpg"
  },
  "archive-barrow-archive": {
    "path": "/images/editorial-licensed/archive-barrow-archive.jpg",
    "alt": "Le président gambien Adama Barrow en 2018 (archive, hors visite à Conakry)",
    "credit": "Chatham House · CC BY 2.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Adama_Barrow_-_2018.jpg",
    "license": "CC BY 2.0",
    "title": "File:Adama Barrow - 2018.jpg"
  },
  "archive-nongo": {
    "path": "/images/editorial-licensed/archive-nongo.jpg",
    "alt": "Stade de Nongo à Conakry, vue générale (archive, hors procédure de candidature)",
    "credit": "Aboubacarkhoraa · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Stade_Nongo.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Stade Nongo.jpg"
  },
  "archive-forage-kindia": {
    "path": "/images/editorial-licensed/archive-forage-kindia.jpg",
    "alt": "Point d’eau à Kindia, en Guinée (illustration, hors travaux du projet de Conakry)",
    "credit": "Abdoulrahamane 99MDS Barry · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Des_enfants_qui_lavent.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Des enfants qui lavent.jpg"
  },
  "archive-materiel-ia": {
    "path": "/images/editorial-licensed/archive-materiel-ia.jpg",
    "alt": "Kit d’intelligence artificielle pour Raspberry Pi 5 (illustration, hors évaluation du PNUD)",
    "credit": "Suyash Dwivedi · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Raspberry_Pi_AI_Kit_for_Raspberry_Pi_5_complete_Kit_07.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Raspberry Pi AI Kit for Raspberry Pi 5 complete Kit 07.jpg"
  },
  "archive-salle-cinema": {
    "path": "/images/editorial-licensed/archive-salle-cinema.jpg",
    "alt": "Écran et rangées de fauteuils dans un cinéma (illustration, hors complexe de Conakry)",
    "credit": "Jorge Simonet · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Sala_de_cine.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Sala de cine.jpg"
  },
  "archive-marche-enta": {
    "path": "/images/editorial-licensed/archive-marche-enta.jpg",
    "alt": "Activité au marché d’Enta à Conakry (archive, hors programme de la Banque mondiale)",
    "credit": "Ousmane Diallo OsmanLeo · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Enta_March%C3%A9_de_Conakry_1.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Enta Marché de Conakry 1.jpg"
  },
  "archive-percussion-djembe": {
    "path": "/images/editorial-licensed/archive-percussion-djembe.jpg",
    "alt": "Le percussionniste guinéen Bolokada Condé au djembé (archive, hors festival annoncé)",
    "credit": "Daniel Schwen · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Bolokada_Conde.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Bolokada Conde.jpg"
  },
  "archive-rencontre-nongo": {
    "path": "/images/editorial-licensed/archive-rencontre-nongo.jpg",
    "alt": "Match de gala au stade de Nongo, à Conakry (archive, hors assemblée fédérale)",
    "credit": "Aboubacarkhoraa · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Match_au_Stade_G%C3%A9n%C3%A9ral_Lansana_Cont%C3%A9_de_Nongo.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Match au Stade Général Lansana Conté de Nongo.jpg"
  },
  "archive-bauxite-boffa": {
    "path": "/images/editorial-licensed/archive-bauxite-boffa.jpg",
    "alt": "Transport de bauxite à Boffa, en Guinée (archive, hors projet annoncé)",
    "credit": "Aboubacarkhoraa · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Transport_de_Bauxite_a_Boffa.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Transport de Bauxite a Boffa.jpg"
  },
  "archive-annexe-28-septembre": {
    "path": "/images/editorial-licensed/archive-annexe-28-septembre.jpg",
    "alt": "Terrain annexe du stade du 28-Septembre à Conakry (archive, hors inspection de la CAF)",
    "credit": "Aboubacarkhoraa · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Stade_anexe_28_septembre.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Stade anexe 28 septembre.jpg"
  },
  "archive-usine-kagbelin": {
    "path": "/images/editorial-licensed/archive-usine-kagbelin.jpg",
    "alt": "Usine de Kagbélin en Guinée (illustration du tissu industriel, hors forum)",
    "credit": "Aboubacarkhoraa · CC BY-SA 4.0 · Wikimedia Commons · format web",
    "source": "https://commons.wikimedia.org/wiki/File:Usine_a_Kagbelin_03.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Usine a Kagbelin 03.jpg"
  },
  "ginola-lele-mawara-band": {
    path: "/images/editorial-licensed/ginola-lele-mawara-band-archives-festival-nuits-dafrique.jpg",
    alt: "Ginola Lélé au micro, lors d’une prestation avec Mawara Band (photo fournie par le Festival Nuits d’Afrique)",
    credit: "Festival International Nuits d’Afrique · photo fournie avec autorisation d’utilisation",
    source: "https://www.festivalnuitsdafrique.com/concerts/ginola-lele-mawara-band/",
    license: "Utilisation autorisée par le titulaire, selon confirmation de la rédaction",
    title: "Ginola Lélé et Mawara Band",
  },
  "see-france-2026-montpellier-diaspora-guineenne": {
    path: "/images/editorial-licensed/maison-relations-internationales-montpellier-2021.jpg",
    alt: "Maison des relations internationales Nelson-Mandela à Montpellier photographiée en 2021 (archive, avant SEE France 2026)",
    credit: "Chabe01 · Wikimedia Commons · CC BY-SA 4.0 · archive 2021",
    source: "https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Sully_-_Montpellier_(FR34)_-_2021-07-12_-_3.jpg",
    license: "CC BY-SA 4.0",
    title: "Maison des relations internationales Nelson-Mandela, Montpellier",
  },
  "djelykaba-bintou-archive-2023": {
    path: "/images/editorial-licensed/djelykaba-bintou-2023.jpg",
    alt: "Djelykaba Bintou lors des Victoires de la musique guinéenne en 2023 (archive, hors concerts annoncés)",
    credit: "Aboubacarkhoraa · Wikimedia Commons · CC BY 4.0 · photo d’archive 2023",
    source: "https://commons.wikimedia.org/wiki/File:DJELYKABA_BINTOU_Meilleure_Artiste_F%C3%A9minine_2023.jpg",
    license: "CC BY 4.0",
    title: "Djelykaba Bintou aux Victoires de la musique guinéenne 2023",
  },
  "simandou-mining-summit-2026-bilan-conferences-conakry-entreprises-locales": {
    path: "/images/editorial-licensed/radisson-blu-conakry-archive-2018.jpg",
    alt: "Bâtiment du Radisson Blu de Conakry photographié en 2018, alors sous l’enseigne Sheraton (archive, hors sommet de novembre 2026)",
    credit: "Aboubacarkhoraa · Wikimedia Commons · CC BY-SA 4.0 · fichier original, archive 2018",
    source: "https://commons.wikimedia.org/wiki/File:Sheraton_Grand_Conakry.jpg",
    license: "CC BY-SA 4.0",
    title: "Ancien Sheraton Grand Conakry, aujourd’hui Radisson Blu",
  },
  "coyah-edg-explique-coupures-electricite-novembre-2026": {
    path: "/images/editorial-licensed/kaleta-dam-2020.jpg",
    alt: "Barrage hydroélectrique de Kaléta photographié en 2020 (archive, sans lien établi avec les coupures de Coyah)",
    credit: "Flucco · CC BY-SA 4.0 · photo redimensionnée",
    source: "https://commons.wikimedia.org/wiki/File:Kaleta-Staudamm.jpg",
    license: "CC BY-SA 4.0",
    title: "Barrage de Kaléta en 2020"
  },
  "sanita-tractopelles-bacs-dechets-communes-guinee-2026": {
    path: "/images/editorial-licensed/conakry-waste-transport-2019.jpg",
    alt: "Collecte et transport de déchets à Conakry en 2019 (archive, hors remise des équipements SANITA)",
    credit: "Aboubacarkhoraa · CC BY-SA 4.0 · photo redimensionnée",
    source: "https://commons.wikimedia.org/wiki/File:Transport_de_poubelle.jpg",
    license: "CC BY-SA 4.0",
    title: "Transport de poubelle à Conakry"
  },
  "guimun-2026-244-jeunes-diplomatie-conakry": {
    path: "/images/editorial-licensed/guimun-venue-2019.jpg",
    alt: "Façade de l’Université Gamal Abdel Nasser de Conakry en 2019 (archive, hors cérémonie GUIMUN 2026)",
    credit: "Ourysow92 · CC BY-SA 4.0 · photo redimensionnée",
    source: "https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_de_l%27Universit%C3%A9_Gamal_Abdel_Nasser_de_Conakry.jpg",
    license: "CC BY-SA 4.0",
    title: "Façade de l’Université Gamal Abdel Nasser de Conakry"
  },
  "siao-2023-archive": {
    "path": "/images/editorial-licensed/siao-2023-archive.jpg",
    "alt": "Stand d’artisanat au SIAO de Ouagadougou en 2023 (archive, sans lien avec l’exposante guinéenne citée)",
    "credit": "KONATEYaya226 · CC BY-SA 4.0 · photo redimensionnée",
    "source": "https://commons.wikimedia.org/wiki/File:Un_vendeur_d%27articles_lors_du_Salon_International_de_l%27Artisanat_de_Ouagadougou_(SIAO_2023).jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Un vendeur d'articles lors du Salon International de l'Artisanat de Ouagadougou (SIAO 2023).jpg"
  },
  "syli-national-archive": {
    "path": "/images/editorial-licensed/syli-national-archive.jpg",
    "alt": "Des joueurs guinéens lors d’un ancien match face à la Côte d’Ivoire (archive, hors décision de la CAF)",
    "credit": "Jean-Marc Liotier · CC BY-SA 2.0 · photo redimensionnée",
    "source": "https://commons.wikimedia.org/wiki/File:Syli_National_de_Guin%C3%A9e_vs._C%C3%B4te_d%27Ivoire.jpg",
    "license": "CC BY-SA 2.0",
    "title": "File:Syli National de Guinée vs. Côte d'Ivoire.jpg"
  },
  "kaloum-conakry": {
    "path": "/images/editorial-licensed/kaloum-conakry.jpg",
    "alt": "Vue aérienne de Kaloum à Conakry en 2021 (archive, hors site du projet hôtelier)",
    "credit": "Boubacar Bila Diao Balde · CC BY-SA 4.0 · photo redimensionnée",
    "source": "https://commons.wikimedia.org/wiki/File:Ville_de_Conaky.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Ville de Conaky.jpg"
  },
  "power": {
    "path": "/images/editorial-licensed/power.webp",
    "alt": "Lignes de transport d’électricité (photo d’illustration)",
    "credit": "Peter Balcerzak · CC BY-SA 3.0",
    "source": "https://commons.wikimedia.org/wiki/File%3APower_Lines_(178579725).jpeg",
    "license": "CC BY-SA 3.0",
    "title": "File:Power Lines (178579725).jpeg"
  },
  "football": {
    "path": "/images/editorial-licensed/football.webp",
    "alt": "Un joueur guinéen lors d’un ancien match contre l’Algérie (archive)",
    "credit": "feguifoot · Public domain",
    "source": "https://commons.wikimedia.org/wiki/File%3AWorld_Cup_Qualification_Africa_Guinea_v_Algeria.jpg",
    "license": "Public domain",
    "title": "File:World Cup Qualification Africa Guinea v Algeria.jpg"
  },
  "market": {
    "path": "/images/editorial-licensed/market.webp",
    "alt": "Vendeuses de mangues en Guinée (archive)",
    "credit": "Hmadiyan · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File%3AMango_sellers.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Mango sellers.jpg"
  },
  "madina": {
    "path": "/images/editorial-licensed/madina.webp",
    "alt": "Vue du marché de Madina à Conakry (archive)",
    "credit": "Thie Abdoul · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File%3AMarch%C3%A9_Madina_4.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Marché Madina 4.jpg"
  },
  "sport": {
    "path": "/images/editorial-licensed/sport.webp",
    "alt": "Enfants pratiquant une activité sportive en Guinée (archive)",
    "credit": "Diane bora · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File%3ADes_enfants_qui_pratique_le_sport_pour_leur_sant%C3%A9.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Des enfants qui pratique le sport pour leur santé.jpg"
  },
  "hpv": {
    "path": "/images/editorial-licensed/hpv.webp",
    "alt": "Seringue de vaccin contre le papillomavirus (photo d’illustration)",
    "credit": "melvil · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File%3AHPV-vaccine-_Gardasil2016JAPAN.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:HPV-vaccine- Gardasil2016JAPAN.jpg"
  },
  "clinic": {
    "path": "/images/editorial-licensed/clinic.webp",
    "alt": "Centre de santé de Madina en Guinée (archive)",
    "credit": "Diane bora · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File%3ACentre_de_sant%C3%A9_de_madina.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Centre de santé de madina.jpg"
  },
  "bottle": {
    "path": "/images/editorial-licensed/bottle.webp",
    "alt": "Packs de bouteilles d’eau (photo d’illustration)",
    "credit": "Eminence190 · CC0",
    "source": "https://commons.wikimedia.org/wiki/File%3APacks_of_OAU_branded_bottled_water_on_sidewalk.jpg",
    "license": "CC0",
    "title": "File:Packs of OAU branded bottled water on sidewalk.jpg"
  },
  "gas": {
    "path": "/images/editorial-licensed/gas.webp",
    "alt": "Bouteilles de gaz domestique (photo d’illustration)",
    "credit": "Evil Monkey · CC BY 2.5",
    "source": "https://commons.wikimedia.org/wiki/File%3ALPG_cylinders.JPG",
    "license": "CC BY 2.5",
    "title": "File:LPG cylinders.JPG"
  },
  "computer": {
    "path": "/images/editorial-licensed/computer.webp",
    "alt": "Salle de classe équipée d’ordinateurs (photo d’illustration)",
    "credit": "Antonio Chaves · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File%3AComputer_classroom.JPG",
    "license": "CC BY-SA 4.0",
    "title": "File:Computer classroom.JPG"
  },
  "ship": {
    "path": "/images/editorial-licensed/ship.webp",
    "alt": "Le navire-hôpital Peace Ark en 2014 (archive)",
    "credit": "U.S. Navy photo by Mass Communication Specialist 1st Class Shannon Renfroe · Public domain",
    "source": "https://commons.wikimedia.org/wiki/File%3APeople's_Liberation_Army_(Navy)_ship_PLA(N)_Peace_Ark_(T-AH_866)_steams_in_close_formation_during_Rim_of_the_Pacific_(RIMPAC)_Exercise_2014.jpg",
    "license": "Public domain",
    "title": "File:People's Liberation Army (Navy) ship PLA(N) Peace Ark (T-AH 866) steams in close formation during Rim of the Pacific (RIMPAC) Exercise 2014.jpg"
  },
  "school": {
    "path": "/images/editorial-licensed/school.webp",
    "alt": "École à Fria, en Guinée (archive)",
    "credit": "Aboubacarkhoraa · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File%3AEcole_%C3%A0_Fria.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Ecole à Fria.jpg"
  },
  "teacher-school": {
    "path": "/images/editorial-licensed/teacher-school.webp",
    "alt": "École normale d’instituteurs de Kindia (archive)",
    "credit": "Rachid Kawass Camara · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File%3AL'ENI_DE_KINDIA.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:L'ENI DE KINDIA.jpg"
  },
  "palais": {
    "path": "/images/editorial-licensed/palais.webp",
    "alt": "Palais du peuple de Conakry lors d’une ancienne célébration (archive)",
    "credit": "Aboubacarkhoraa · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File%3APalais_du_peuple_de_Conakry_le_jour_de_l%E2%80%99ind%C3%A9pendance_Guin%C3%A9e_01.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Palais du peuple de Conakry le jour de l’indépendance Guinée 01.jpg"
  },
  "independence": {
    "path": "/images/editorial-licensed/independence.webp",
    "alt": "Célébration passée de l’indépendance à Conakry (archive)",
    "credit": "Aboubacarkhoraa · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File%3AJour_de_l%E2%80%99ind%C3%A9pendance_Guin%C3%A9e_02.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Jour de l’indépendance Guinée 02.jpg"
  },
  "wood": {
    "path": "/images/editorial-licensed/wood.webp",
    "alt": "Transport de bois à vélo en Guinée (archive)",
    "credit": "Aboubacarkhoraa · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File%3ATransport_de_boie_sur_v%C3%A9lo_8.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Transport de boie sur vélo 8.jpg"
  },
  "mask": {
    "path": "/images/editorial-licensed/mask.webp",
    "alt": "Masque kpelle originaire de Guinée, conservé dans une collection (archive)",
    "credit": "Raccolte Extraeuropee del Castello Sforzesco · CC BY-SA 3.0",
    "source": "https://commons.wikimedia.org/wiki/File%3ARaccolte_Extraeuropee_-_AFR_00034_Bassani_-_Maschera_Kpelle_-_Guinea.jpg",
    "license": "CC BY-SA 3.0",
    "title": "File:Raccolte Extraeuropee - AFR 00034 Bassani - Maschera Kpelle - Guinea.jpg"
  },
  "bank": {
    "path": "/images/editorial-licensed/bank.webp",
    "alt": "Bâtiment de la Banque centrale de la République de Guinée (archive)",
    "credit": "Ourysow92 · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File%3ABanque_central_de_la_r%C3%A9publique_de_Guinee.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Banque central de la république de Guinee.jpg"
  },
  "handball": {
    "path": "/images/editorial-licensed/handball.webp",
    "alt": "Match de handball entre la Tchéquie et la France en 2010 (photo d’illustration)",
    "credit": "Steindy ( talk ) 00:03, 21 January 2010 (UTC) · CC BY-SA 3.0",
    "source": "https://commons.wikimedia.org/wiki/File%3ACZE_vs_FRA_(01)_-_2010_European_Men's_Handball_Championship.jpg",
    "license": "CC BY-SA 3.0",
    "title": "File:CZE vs FRA (01) - 2010 European Men's Handball Championship.jpg"
  },
  "plastic": {
    "path": "/images/editorial-licensed/plastic.webp",
    "alt": "Déchets plastiques (photo d’illustration)",
    "credit": "Mandeiya flower · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File%3APlastic_waste_pollution.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Plastic waste pollution.jpg"
  },
  "rice-field": {
    "path": "/images/editorial-licensed/rice-field.webp",
    "alt": "Rizière en Guinée (archive)",
    "credit": "Flucco · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File%3AReisfeldTelimele.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:ReisfeldTelimele.jpg"
  },
  "rice-harvest": {
    "path": "/images/editorial-licensed/rice-harvest.webp",
    "alt": "Récolte de riz en Guinée (archive)",
    "credit": "Flucco · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File%3AReisernte.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Reisernte.jpg"
  },
  "grain": {
    "path": "/images/editorial-licensed/grain.webp",
    "alt": "Tamisage du grain en Guinée (archive)",
    "credit": "AConde11 · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File%3ATamisage_du_grain.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Tamisage du grain.jpg"
  },
  "media": {
    "path": "/images/editorial-licensed/media.webp",
    "alt": "Bâtiment de la Radiodiffusion Télévision Guinéenne (archive)",
    "credit": "Aboubacarkhoraa · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File%3ARTG_Guin%C3%A9e.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:RTG Guinée.jpg"
  },
  "university": {
    "path": "/images/editorial-licensed/university.webp",
    "alt": "Bâtiment universitaire en Guinée (archive)",
    "credit": "Utad Guinée · CC BY-SA 3.0",
    "source": "https://commons.wikimedia.org/wiki/File%3AUniversit%C3%A9_Thierno_Amadou_Diallo_-_UTAD.jpg",
    "license": "CC BY-SA 3.0",
    "title": "File:Université Thierno Amadou Diallo - UTAD.jpg"
  },
  "road": {
    "path": "/images/editorial-licensed/road.webp",
    "alt": "Route Conakry-Boffa en Guinée (archive)",
    "credit": "Cooperazione · CC BY-SA 3.0",
    "source": "https://commons.wikimedia.org/wiki/File%3AStrada_Conakry-_Boffa_Guinea.jpg",
    "license": "CC BY-SA 3.0",
    "title": "File:Strada Conakry- Boffa Guinea.jpg"
  },
  "adama": {
    "path": "/images/editorial-licensed/adama.webp",
    "alt": "Adama Barrow en 2018 (archive)",
    "credit": "Chatham House · CC BY 2.0",
    "source": "https://commons.wikimedia.org/wiki/File%3AAdama_Barrow%2C_President%2C_Republic_of_the_Gambia_-_2018_(cropped).jpg",
    "license": "CC BY 2.0",
    "title": "File:Adama Barrow, President, Republic of the Gambia - 2018 (cropped).jpg"
  },
  "mamadi": {
    "path": "/images/editorial-licensed/mamadi.webp",
    "alt": "Mamadi Doumbouya en 2022 (archive)",
    "credit": "Ambassade des Etats-Unis Conakry, Guinée · Public domain",
    "source": "https://commons.wikimedia.org/wiki/File%3AMamadi_Doumbouya_2022.jpg",
    "license": "Public domain",
    "title": "File:Mamadi Doumbouya 2022.jpg"
  },
  "stadium": {
    "path": "/images/editorial-licensed/stadium.webp",
    "alt": "Stade national de Guinée à Conakry (archive)",
    "credit": "Sazzi88 · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File%3AGuinea_National_%2C_Stadium.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Guinea National , Stadium.jpg"
  },
  "water-nature": {
    "path": "/images/editorial-licensed/water-nature.webp",
    "alt": "Source naturelle de Ninguelande en Guinée (archive)",
    "credit": "Mostshine · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File%3ASource_NINGUELANDE.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Source NINGUELANDE.jpg"
  },
  "cinema": {
    "path": "/images/editorial-licensed/cinema.webp",
    "alt": "Tournage dans un studio de cinéma guinéen (archive)",
    "credit": "MoussaFernandez · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File%3AMAKING_OFF_DES_STUDIOS_MK_KINGDOM.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:MAKING OFF DES STUDIOS MK KINGDOM.jpg"
  },
  "djembe": {
    "path": "/images/editorial-licensed/djembe.webp",
    "alt": "Deux djembés (photo d’illustration)",
    "credit": "Edwin1971 at Dutch Wikipedia · CC BY-SA 3.0",
    "source": "https://commons.wikimedia.org/wiki/File%3ADjemb%C3%A9's.jpg",
    "license": "CC BY-SA 3.0",
    "title": "File:Djembé's.jpg"
  },
  "museum": {
    "path": "/images/editorial-licensed/museum.webp",
    "alt": "Musée régional de Boké en Guinée (archive)",
    "credit": "Sayd224 · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File%3AB%C3%A2timent_du_mus%C3%A9e_r%C3%A9gional_de_Bok%C3%A9_avec_un_bel_environnement.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Bâtiment du musée régional de Boké avec un bel environnement.jpg"
  },
  "bauxite": {
    "path": "/images/editorial-licensed/bauxite.webp",
    "alt": "Infrastructure de transport de bauxite à Boffa, en Guinée (archive)",
    "credit": "Aboubacarkhoraa · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File%3ATransport_de_Bauxite_a_Boffa.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Transport de Bauxite a Boffa.jpg"
  },
  "students": {
    "path": "/images/editorial-licensed/students.webp",
    "alt": "Élèves guinéens photographiés lors d’une ancienne distinction (archive)",
    "credit": "MoussaFernandez · CC BY-SA 4.0",
    "source": "https://commons.wikimedia.org/wiki/File%3ATrois_%C3%A9l%C3%A8ves_de_la_Guin%C3%A9e_remporte_trois_prix_%C3%A0_l'international_06.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Trois élèves de la Guinée remporte trois prix à l'international 06.jpg"
  },
  "arpt-guinee": {
    "path": "/images/editorial-licensed/arpt-guinee.jpg",
    "alt": "Bâtiment de l’ARPT à Conakry photographié en 2022 (archive, hors réunion Fratel)",
    "credit": "Aboubacarkhoraa · CC BY-SA 4.0 · photo redimensionnée",
    "source": "https://commons.wikimedia.org/wiki/File:B%C3%A2timent_principal_de_l%27ARPT_Guin%C3%A9e.jpg",
    "license": "CC BY-SA 4.0",
    "title": "File:Bâtiment principal de l'ARPT Guinée.jpg"
  },
  "pepiniere-guinee": {
    "path": "/images/editorial-licensed/pepiniere-guinee.jpg",
    "alt": "Jeune fille parmi des plants dans une pépinière forestière en Guinée en 2025 (archive, hors site de Simandou)",
    "credit": "Thie Abdoul · CC0 · photo redimensionnée",
    "source": "https://commons.wikimedia.org/wiki/File:Jeune_fille_dans_une_p%C3%A9pini%C3%A8re_foresti%C3%A8re_en_Guin%C3%A9e.jpg",
    "license": "CC0",
    "title": "File:Jeune fille dans une pépinière forestière en Guinée.jpg"
  },
  "mma-cage": {
    "path": "/images/editorial-licensed/mma-cage.jpg",
    "alt": "Cage de compétition de MMA photographiée en 2010 (archive, sans lien avec les lauréats de Sonfonia)",
    "credit": "Fjchrisk · CC BY-SA 3.0 · photo extraite de CWC Validation.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Circular_MMA_cage.jpg",
    "license": "CC BY-SA 3.0",
    "title": "File:Circular MMA cage.jpg"
  }
};

const photoKeyBySlug: Record<string, string> = {
  "mamou-kouloumba-mara-feu-tricolore-alerte-sms": "archive-mamou-circulation",
  "omvs-xxe-conference-conakry-21-decembre-2026": "archive-fleuve-senegal",
  "salon-musique-guineenne-diaspora-industries-culturelles-conakry": "archive-percussion-guinee",
  "meteo-vague-de-froid-15-19-decembre-conakry-guinee-forestiere": "archive-relief-mamou",
  "victoires-musique-guineenne-salon-professionnel-ccfg-15-16-decembre": "archive-micro-musique",
  "guinee-pret-badea-70-millions-developpement-rural-pdri-rhfg": "archive-champ-guinee",
  "budget-2027-41130-milliards-investissement-previsions-guinee": "archive-palais-ouest",
  "sierba-2027-conakry-energies-renouvelables-25-27-mars": "archive-solaire",
  "gsa-dix-ans-mentorat-guineens-etats-unis": "archive-mentorat",
  "aegb-etudiants-guineens-belgique-entraide": "archive-universite-bruxelles",
  "simandou-mining-summit-2026-bilan-conferences-conakry-entreprises-locales": "archive-conakry-vue",
  "syli-25-joueurs-erythree-novembre-2026": "archive-syli-can",
  "plfr-2026-pleniere-recettes-31-octobre-guinee": "archive-palais-entree",
  "caf-can-retour-deux-ans-decision-octobre-2026": "archive-finale-can",
  "fana-soumah-fonctions-priorites-ministere-numerique": "archive-guilab",
  "culture-communication-budgets-2026-controle-parlementaire": "archive-spectacle-guinee",
  "election-feguifoot-quatre-listes-provisoires-27-octobre-2026": "archive-supporteurs-nongo",
  "justice-guinee-nouvelles-cours-appel-labe-nzerekore-commerce": "archive-ville-labe",
  "pme-guineennes-afg-bank-proparco-60-millions-euros": "archive-commerce-bossou",
  "education-numerique-guinee-partenariat-orange-unicef-50-ecoles": "archive-laboratoire-informatique",
  "guinee-rentree-parlementaire-10e-legislature-octobre-2026": "archive-palais-esplanade",
  "guinee-banque-mondiale-cadre-partenariat-2027-2033": "archive-banque-mondiale",
  "guinee-prix-eau-embouteillee-hausses-injustifiees-octobre-2026": "archive-eau-bouteille",
  "eliminatoires-can-2027-guinee-bat-kenya-guirassy": "archive-guirassy",
  "guinee-emprunt-obligataire-2500-milliards-gnf-2026": "archive-bcrg",
  "eliminatoires-can-2027-guinee-defaite-afrique-du-sud-kenya": "archive-syli-ghana",
  "28-septembre-1958-vote-independance-guinee": "archive-sekou-toure",
  "fonction-publique-calendrier-recrutements-2026-2027-guinee": "archive-administration-kindia",
  "eliminatoires-can-2027-25-joueurs-guinee-afrique-du-sud-kenya": "archive-syli-archive",
  "guinee-lance-collecte-premier-recensement-general-entreprises-rge-1": "archive-commerce-enta",
  "securite-alimentaire-un-nouvel-entrepot-de-40-000-tonnes-inaugure-a-conakry": "archive-denrees",
  "handball-la-guinee-decroche-une-qualification-historique-pour-le-mondial-junior-masculin-2027": "archive-salle-handball",
  "cnss-guinee-le-controle-des-preuves-de-vie-des-pensionnes-se-deroule-jusqu-au-15-decembre-2026": "archive-conakry-rue",
  "guinee-119-etablissements-publics-evalues-apres-neuf-ans-d-interruption": "archive-mairie-kassa",
  "plastiques-a-usage-unique-en-guinee-ce-que-prevoit-le-nouveau-cadre-d-application": "archive-pollution-plastique",
  "medias-awards-guinee-2026-la-cinquieme-edition-met-la-presse-ecrite-a-l-honneur": "archive-photographe-guinee",
  "guinee-la-rentree-scolaire-fixee-au-5-octobre-2026-la-reprise-administrative-au-21-septembre": "archive-ecole-fotoba",
  "musique-foudis-diallo-selectionnee-pour-representer-la-guinee-au-festival-sica-2026": "archive-microphone-chant",
  "sante-des-jeunes-conakry-accueille-une-conference-africaine-sur-les-droits-sexuels-et-reproductifs": "archive-hopital-conakry",
  "guinee-gambie-la-visite-d-adama-barrow-relance-la-cooperation-bilaterale": "archive-barrow-archive",
  "can-2032-et-2036-la-guinee-officialise-sa-candidature-a-l-organisation": "archive-nongo",
  "eau-potable-a-conakry-le-peag-mise-aussi-sur-la-restauration-des-ecosystemes": "archive-forage-kindia",
  "intelligence-artificielle-la-guinee-evalue-sa-preparation-avec-l-outil-aila-du-pnud": "archive-materiel-ia",
  "cinema-center-de-conakry-un-complexe-culturel-annonce-sur-le-site-de-l-ancien-cinema-liberte": "archive-salle-cinema",
  "emploi-et-croissance-ce-que-prevoit-le-nouveau-partenariat-entre-la-guinee-et-la-banque-mondiale": "archive-marche-enta",
  "djembe-conakry-prepare-un-festival-international-du-8-au-13-decembre-2026": "archive-percussion-djembe",
  "feguifoot-crise-assemblee": "archive-rencontre-nongo",
  "projet-minier-guinee-investissement": "archive-bauxite-boffa",
  "stade-du-28-septembre-ce-que-permet-l-homologation-temporaire-accordee-par-la-caf": "archive-annexe-28-septembre",
  "fonasem-2026-sous-traitance-pme-mines-conakry": "archive-usine-kagbelin",
  "ginola-lele-benkadi-quebec": "ginola-lele-mawara-band",
  "see-france-2026-montpellier-diaspora-guineenne": "see-france-2026-montpellier-diaspora-guineenne",
  "simandou-sommet-2026-guilab-medusa-via-africa-connectivite": "simandou-mining-summit-2026-bilan-conferences-conakry-entreprises-locales",
  "djelykaba-bintou-canada-avril-2027-annonce": "djelykaba-bintou-archive-2023",
  "siao-2026-nafina-keita-fonio-guinee-ouagadougou": "siao-2023-archive",
  "doubletree-hilton-conakry-kaloum-2029": "kaloum-conakry",
  "electricite-guinee-financement-additionnel-paaeg-2-27-8-millions": "power",
  "recensement-entreprises-guinee-forecariah-rge-1": "madina",
  "economie-guinee-banque-mondiale-croissance-diversification-2026": "market",
  "festibeg-2026-sport-sante-conakry-decembre": "sport",
  "cancer-guinee-vaccin-hpv-centres-cancerologie-2027": "hpv",
  "sante-3-0-guinee-prevention-depistage-proximite": "clinic",
  "eau-embouteillee-guinee-nouveaux-prix-plafonds-octobre-2026": "bottle",
  "competences-numeriques-programme-r-cun-2000-beneficiaires-guinee": "computer",
  "kankan-explosion-bouteille-gaz-atelier-bilan-provisoire": "gas",
  "conakry-navire-hopital-auspicious-ark-soins-gratuits": "ship",
  "rentree-scolaire-guinee-reprise-effective-inegale-2026": "school",
  "guinee-68-ans-independance-jeunesse-2-octobre-2026": "independence",
  "guinee-reprise-coupe-transport-bois-controle-octobre-2026": "wood",
  "guinee-recrutement-6000-enseignants-candidatures-2026": "teacher-school",
  "fesmaf-2026-nzerekore-festival-masques-folklores-guinee-forestiere": "mask",
  "can-u18-handball-guinee-demi-finales-mondial-2027": "handball",
  "plastiques-usage-unique-echeance-20-septembre-guinee": "plastic",
  "riz-local-le-programme-ewasme-etend-son-appui-aux-entreprises-dirigees-par-des-femmes": "grain",
  "jeux-universitaires-africains-2026-une-delegation-guineenne-de-72-membres-au-caire": "university",
  "guinee-cote-d-ivoire-mamadi-doumbouya-recu-par-alassane-ouattara-a-abidjan": "mamadi",
  "guinee-trois-prets-de-la-bidc-pour-des-projets-routiers-energetiques-et-sanitaires": "road",
  "guinee-gambie-les-principaux-dossiers-evoques-lors-de-la-visite-d-adama-barrow-a-conakry": "adama",
  "statistique-et-demographie-26-laureats-guineens-admis-dans-trois-grandes-ecoles-africaines": "students",
  "agriconnect-guinee-riz-volaille-fonio-et-mangue-au-c-ur-d-un-pacte-agricole": "rice-field",
  "patrimoine-la-guinee-engage-une-demarche-pour-recuperer-des-manuscrits-conserves-en-france": "museum",
  "conakry-reunion-annuelle-fratel-2026-regulateurs-telecoms": "arpt-guinee",
  "beyla-simandou-pepiniere-especes-vegetales-locales": "pepiniere-guinee",
  "talents-voix-sonfonia-salimatou-sylla-mohamed-lamine-kaba": "mma-cage",
  "guinee-emprunt-obligataire-2026-4579-milliards-souscriptions": "bank"
};

export function getLicensedEditorialPhoto(slug: string): LicensedEditorialPhoto | undefined {
  const key = photoKeyBySlug[slug];
  return key ? photos[key] : undefined;
}

export const restoredOriginalPhotoSlugs = new Set([
  "guinee-u17-victoire-niger",
  "guinee-calendrier-restitution-samory-toure-bocar-biro-2026",
  "grand-bal-2026-guinee-invitee-honneur-youssou-ndour",
  "peche-maritime-en-guinee-reprise-des-activites-apres-deux-mois-de-repos-biologique"
]);
