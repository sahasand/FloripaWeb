/* Where things are. Beaches and neighborhoods: [lat, lng] from OpenStreetMap, beaches nudged to the part people use.
   The wind model snaps beaches to the shoreline by itself. Secrets carry their own coords in gems.js. */
var LUGARES = {
  praias: {
    'praia-mole': [-27.6027, -48.4325], 'praia-da-galheta': [-27.5935, -48.4245], 'praia-do-gravata': [-27.6134, -48.4336], 'praia-da-joaquina': [-27.6298, -48.4487],
    'barra-da-lagoa': [-27.5733, -48.4240], 'praia-do-mocambique': [-27.5000, -48.4010], 'praia-do-santinho': [-27.4580, -48.3755], 'praia-dos-ingleses': [-27.4345, -48.3920],
    'praia-brava': [-27.3993, -48.4129], 'lagoinha-do-norte': [-27.3889, -48.4249], 'canasvieiras': [-27.4268, -48.4611], 'jurere-tradicional': [-27.4365, -48.4870],
    'jurere-internacional': [-27.4360, -48.5010], 'praia-do-forte': [-27.4335, -48.5170], 'praia-da-daniela': [-27.4489, -48.5331], 'sambaqui': [-27.4912, -48.5313],
    'santo-antonio-de-lisboa': [-27.5075, -48.5205], 'costa-da-lagoa': [-27.5431, -48.4610], 'lagoa-da-conceicao': [-27.6035, -48.4640], 'novo-campeche': [-27.6660, -48.4735],
    'praia-do-campeche': [-27.6860, -48.4830], 'ilha-do-campeche': [-27.6965, -48.4690], 'praia-da-armacao': [-27.7440, -48.5060], 'praia-do-matadeiro': [-27.7544, -48.4981],
    'lagoa-do-peri': [-27.7270, -48.5110], 'lagoinha-do-leste': [-27.7739, -48.4855], 'pantano-do-sul': [-27.7825, -48.5120], 'praia-dos-acores': [-27.7850, -48.5235],
    'praia-da-solidao': [-27.7943, -48.5334], 'praia-do-saquinho': [-27.8039, -48.5369], 'praia-dos-naufragados': [-27.8340, -48.5634], 'ribeirao-da-ilha': [-27.7200, -48.5646]
  },
  bairros: {
    'jurere-internacional': [-27.4403, -48.5050], 'jurere-tradicional': [-27.4411, -48.4850], 'canasvieiras': [-27.4310, -48.4590], 'ingleses': [-27.4370, -48.4000],
    'santinho': [-27.4570, -48.3830], 'praia-brava': [-27.3985, -48.4160], 'lagoa-da-conceicao': [-27.6040, -48.4690], 'barra-da-lagoa': [-27.5745, -48.4290],
    'campeche': [-27.6790, -48.4910], 'armacao': [-27.7490, -48.5077], 'pantano-do-sul': [-27.7805, -48.5100], 'ribeirao-da-ilha': [-27.7170, -48.5600],
    'centro': [-27.5950, -48.5500], 'trindade': [-27.5894, -48.5224], 'santa-monica': [-27.5905, -48.5060], 'santo-antonio-de-lisboa': [-27.5075, -48.5170],
    'sambaqui': [-27.4892, -48.5290], 'cacupe': [-27.5372, -48.5230]
  }
};
if (typeof module !== 'undefined') module.exports = LUGARES;
