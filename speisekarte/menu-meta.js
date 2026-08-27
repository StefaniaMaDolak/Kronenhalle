(() => {
  const proteinBadges = {
    "ACEITUNAS CON ANCHOAS": ["Fisch"],
    "SARDINAS / SARDINILLAS": ["Fisch"],
    "CHORIZO IBÉRICO": ["Schwein"],
    "SALCHICHÓN IBÉRICO": ["Schwein"],
    "FUET BASTONET": ["Schwein"],
    "LOMO EMBUCHADO": ["Schwein"],
    "JAMÓN SERRANO RESERVA": ["Schwein"],
    "JAMÓN IBÉRICA PALETA": ["Schwein"],
    "CHORIZO A LA SIDRA": ["Schwein"],
    "ALBÓNDIGAS": ["Rind"],
    "POLLO AL JEREZ": ["Poulet"],
    "ABANICO IBÉRICO": ["Schwein"],
    "BOQUERONES": ["Fisch"],
    "GAMBAS AL AJILLO": ["Krustentiere"],
    "PULPO Á FEIRA": ["Weichtiere"],
    "BUÑUELOS DE BACALAO": ["Fisch"],
    "BOQUERONES FRITOS": ["Fisch"],
    "GAMBAS FRITAS": ["Krustentiere"],
    "CALAMARES FRITOS": ["Weichtiere"],
    "FRITURA MIXTA": ["Fisch", "Krustentiere", "Weichtiere"],
    "PAELLA DE POLLO": ["Poulet"],
    "PAELLA DE MARISCO": ["Krustentiere", "Weichtiere"],
    "PAELLA MIXTA": ["Poulet", "Krustentiere", "Weichtiere"]
  };

  const extraDietBadges = {
    "GAZPACHO ANDALUZ": ["Vegan"],
    "TARTA DE CHOCOLATE": ["Glutenfrei"],
    "HELADOS": ["Vegi"]
  };

  const origins = {
    "ACEITUNAS GORDAL": "Priorat, Katalonien – große grüne spanische Oliven.",
    "ACEITUNAS CON ANCHOAS": "Spanien – Oliven mit Sardellenfüllung.",
    "PAN CON TOMATE": "Katalonien, Spanien – dort als Pa amb tomàquet bekannt.",
    "PAN DE AJO": "Spanien – geröstetes Knoblauchbrot als Tapasbegleiter.",
    "GAZPACHO ANDALUZ": "Andalusien, Spanien – kalte Gemüsesuppe.",
    "SARDINAS / SARDINILLAS": "Spanien – Premium-Sardinen aus der Dose.",
    "MANCHEGO MARINADO": "La Mancha, Spanien – marinierter Schafskäse.",
    "MANTECA FLORAL": "Spanien – gereifter Schafskäse mit Blüten.",
    "SELECCIÓN DE QUESOS": "Spanien – Käseauswahl aus Schaf-, Kuh- und Ziegenmilch.",
    "CHORIZO IBÉRICO": "Spanien – Paprikawurst vom Ibérico-Schwein.",
    "SALCHICHÓN IBÉRICO": "Spanien – luftgetrocknete Salami vom Ibérico-Schwein.",
    "FUET BASTONET": "Katalonien, Spanien – Fuet von Casa Riera Ordeix.",
    "LOMO EMBUCHADO": "Spanien – luftgetrocknete Duroc-Schweinelende.",
    "JAMÓN SERRANO RESERVA": "Trevélez, Spanien – Duroc-Rohschinken mit IGP-Herkunft.",
    "JAMÓN IBÉRICA PALETA": "Spanien – gereifte Schulter vom Ibérico-Schwein.",
    "PATATAS BRAVAS": "Spanien – klassische Tapas-Kartoffeln mit würziger Sauce.",
    "PAPAS ARRUGADAS": "Kanarische Inseln, Spanien – Salzkartoffeln mit Mojo.",
    "TORTILLA DE PATATAS": "Spanien – Kartoffel-Eierkuchen mit Zwiebeln.",
    "PIMIENTOS DE PADRÓN": "Galicien, Spanien – kleine gebratene Paprikaschoten.",
    "PISTO": "Spanien – langsam geschmortes Gemüsegericht.",
    "BERENJENAS CON MIEL": "Andalusien, Spanien – Aubergine mit Honig.",
    "CALABACÍN CON MENTA": "Spanien – Zucchini mit Minze und Essig.",
    "CHAMPIÑONES AL AJILLO": "Spanien – Pilze nach Knoblauchart.",
    "QUESO ASADO": "Spanien – gebratener Kuhmilchkäse mit Mojo.",
    "ALBÓNDIGAS VEGANAS": "Spanien – pflanzliche Variante klassischer Albóndigas.",
    "CHORIZO A LA SIDRA": "Nordspanien – Chorizo, traditionell mit Apfelwein gegart.",
    "ALBÓNDIGAS": "Spanische Zubereitung mit Schweizer Rindfleisch.",
    "POLLO AL JEREZ": "Spanische Zubereitung mit Schweizer Poulet und Sherry.",
    "ABANICO IBÉRICO": "Spanien – Rippenstück vom Ibérico-Schwein.",
    "BOQUERONES": "Spanische Zubereitung; Sardellen aus Wildfang, Sardinien.",
    "GAMBAS AL AJILLO": "Spanische Zubereitung; Crevetten aus Zucht, Vietnam.",
    "PULPO Á FEIRA": "Galicien, Spanien; Oktopus aus Indonesien.",
    "BUÑUELOS DE BACALAO": "Spanien – Kabeljau-Teigbällchen; Fisch aus Spanien.",
    "BOQUERONES FRITOS": "Spanische Zubereitung; Sardellen aus Wildfang, Sardinien.",
    "GAMBAS FRITAS": "Spanische Zubereitung; Crevetten aus Zucht, Vietnam.",
    "CALAMARES FRITOS": "Spanische Zubereitung; Calamares aus dem Südatlantik.",
    "FRITURA MIXTA": "Spanische Fisch- und Meeresfrüchteplatte; Herkunft je Bestandteil siehe Deklaration.",
    "TOMATE Y CEBOLLA": "Spanien – schlichter Tomaten-Zwiebel-Salat.",
    "ENSALADA SEVILLA": "Spanische Salatzubereitung mit Gemüse und Hausdressing.",
    "ENSALADA CABRA": "Spanische Salatzubereitung mit warmem Ziegenkäse.",
    "PAELLA DE VERDURA": "Valencia, Spanien – pflanzliche Paella-Variante.",
    "PAELLA DE POLLO": "Valencia, Spanien – Paella-Variante mit Schweizer Poulet.",
    "PAELLA DE MARISCO": "Valencia, Spanien – Paella mit Meeresfrüchten; Herkunft siehe Deklaration.",
    "PAELLA MIXTA": "Valencia, Spanien – Paella mit Schweizer Poulet und Meeresfrüchten.",
    "CREMA CATALANA": "Katalonien, Spanien – traditionelle gebrannte Creme.",
    "CHURROS Y CHOCOLATE": "Spanien – frittiertes Gebäck mit warmer Schokolade.",
    "TARTA DE CHOCOLATE": "Hausgemachter Schokoladenkuchen ohne Mehl.",
    "TARTA DE QUESO VASCA": "Baskenland, Spanien – gebackener Cheesecake.",
    "AFFOGATO AL CAFFÈ": "Italien – Vanilleglacé mit heißem Espresso.",
    "COPA MÁLAGA": "Málaga, Spanien – Rahmglace mit Rosinen und süßem Sherry.",
    "SORBETE DE LIMÓN AL CAVA": "Spanische Dessertkombination aus Zitronensorbet und Cava.",
    "SORBETE DE CASSIS Y LICOR": "Sorbet-Dessert mit Cassislikör.",
    "HELADOS": "Auswahl an Glacé; Sorten und Herkunft bitte beim Service erfragen."
  };

  const categoryTips = {
    "APERITIVOS": "Als kleinen Auftakt bestellen oder gemeinsam zu weiteren Tapas teilen.",
    "QUESOS & CHACINAS": "In kleinen Portionen teilen; Käse und Charcuterie entfalten ihr Aroma nicht eiskalt am besten.",
    "SIN CARNE": "Am besten direkt nach dem Servieren warm genießen und als Tapas teilen.",
    "CON CARNE": "Direkt warm genießen und mit mehreren Tapas in die Tischmitte stellen.",
    "PESCADOS Y MARISCOS": "Am besten frisch und direkt nach dem Servieren genießen.",
    "ENSALADAS": "Als frische Begleitung zu mehreren warmen Tapas teilen.",
    "PAELLA": "Frisch aus der Pfanne gemeinsam teilen; die Zubereitungszeit beträgt etwa 30 Minuten.",
    "POSTRES": "Zum Abschluss teilen oder mit Kaffee genießen."
  };

  const specialTips = {
    "PAN CON TOMATE": "In Katalonien wird Tomate traditionell auf geröstetem Brot verrieben und mit Olivenöl vollendet.",
    "GAZPACHO ANDALUZ": "Gut gekühlt genießen – Gazpacho gehört zu den bekanntesten Sommergerichten Andalusiens.",
    "PAPAS ARRUGADAS": "Die runzelige Salzkruste ist typisch für die Kanaren; beide Mojo-Saucen abwechselnd probieren.",
    "TORTILLA DE PATATAS": "Ein spanischer Klassiker, der warm oder bei Raumtemperatur gegessen wird.",
    "PIMIENTOS DE PADRÓN": "Traditionell gilt: Die meisten sind mild, einzelne können überraschend scharf sein.",
    "BERENJENAS CON MIEL": "Die Kombination aus knuspriger Aubergine und Honig ist besonders in Andalusien verbreitet.",
    "CHORIZO A LA SIDRA": "Diese Kombination aus Chorizo und Apfelwein ist besonders mit Asturien verbunden.",
    "PULPO Á FEIRA": "Ein galicischer Klassiker, traditionell schlicht mit Paprika, Salz und Olivenöl serviert.",
    "PAELLA DE VERDURA": "Paella stammt aus der Region Valencia und wird traditionell gemeinsam aus der Pfanne gegessen.",
    "PAELLA DE POLLO": "Paella stammt aus der Region Valencia und wird traditionell gemeinsam aus der Pfanne gegessen.",
    "PAELLA DE MARISCO": "Paella stammt aus der Region Valencia und wird traditionell gemeinsam aus der Pfanne gegessen.",
    "PAELLA MIXTA": "Paella stammt aus der Region Valencia und wird traditionell gemeinsam aus der Pfanne gegessen.",
    "CREMA CATALANA": "Die karamellisierte Zuckerschicht kurz vor dem Essen aufbrechen und mit der Creme zusammen genießen.",
    "CHURROS Y CHOCOLATE": "Churros direkt warm in die Schokoladensauce tauchen.",
    "AFFOGATO AL CAFFÈ": "Den Espresso direkt über die Glacé gießen und sofort genießen."
  };

  function inferAllergens(description) {
    const text = description.toLowerCase();
    const allergens = new Set();
    if (/(brot|teig|churros)/.test(text)) allergens.add("Glutenhaltiges Getreide");
    if (/(käse|manchego|tetilla|mahón|sarró|glacé|rahm|creme|cheesecake|schokoladensauce)/.test(text)) allergens.add("Milch");
    if (/(eier|eierkuchen|alioli|mayo|creme|churros|schoggikuchen|cheesecake)/.test(text)) allergens.add("Ei");
    if (/(sardell|sardinen|kabeljau|boquerones|bacalao|fisch)/.test(text)) allergens.add("Fisch");
    if (/(gambas|crevetten|meeresfrüchte)/.test(text)) allergens.add("Krustentiere");
    if (/(pulpo|oktopus|calamares|tintenfisch|meeresfrüchte)/.test(text)) allergens.add("Weichtiere");
    if (/nüsse/.test(text)) allergens.add("Schalenfrüchte");
    if (/senf/.test(text)) allergens.add("Senf");
    if (/(sherry|cava|likör|essig|apfelwein)/.test(text)) allergens.add("Sulfite möglich");
    const known = allergens.size ? [...allergens].join(", ") + ". " : "Aus der Kurzbeschreibung nicht eindeutig bestimmbar. ";
    return known + "Rezeptur und mögliche Kreuzkontamination bitte verbindlich beim Service abklären.";
  }

  const meta = {};
  (window.menuData || []).forEach(group => {
    group.dishes.forEach(dish => {
      const badges = [];
      if (dish.tag) badges.push(dish.tag);
      (extraDietBadges[dish.name] || []).forEach(badge => {
        if (!badges.includes(badge)) badges.push(badge);
      });
      (proteinBadges[dish.name] || []).forEach(badge => badges.push(badge));
      meta[dish.name] = {
        badges,
        origin: origins[dish.name] || "Spanien – genaue Herkunft bitte beim Service erfragen.",
        allergens: inferAllergens(dish.description || ""),
        tip: specialTips[dish.name] || categoryTips[group.category] || "Weitere Informationen bitte beim Service erfragen."
      };
    });
  });

  window.menuMeta = meta;
})();
