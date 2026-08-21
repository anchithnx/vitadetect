"""
Static educational content for prediction output classes.
"""

CONTENT_MAP = {
    "Normal": {
        "symptoms": ["No signs of vitamin deficiency detected in this assessment"],
        "causes": ["Not applicable — indicates nutrient levels appear balanced based on the current analysis"],
        "foods": ["Continue eating a varied diet with fruits, vegetables, whole grains, and protein sources"],
        "lifestyle": [
            "Maintain regular meals with a variety of food groups",
            "Get periodic checkups even without symptoms, since some deficiencies develop gradually",
        ],
        "supplements": [
            "Not typically needed if maintaining a balanced diet — consult a doctor before starting any supplement routine",
        ],
        "recovery_timeline": "Not applicable — no deficiency detected.",
        "recoveryTimeline": "Not applicable — no deficiency detected.",
        "recommendations": [
            "Keep up your current balanced diet",
            "Continue regular physical activity and reasonable sun exposure",
            "Re-check periodically, especially if your diet or health circumstances change",
        ],
        "dashboard": {
            "water": 75, "protein": 72, "iron": 70, "vitaminD": 68,
            "vitaminB12": 70, "vitaminC": 75, "fiber": 65, "calcium": 70,
        },
    },

    "Vitamin A deficiency": {
        "symptoms": [
            "Night blindness (difficulty seeing in low light or adjusting to darkness)",
            "Dry or rough patches of skin",
            "Dry or irritated eyes",
            "Increased frequency of infections",
            "Slow-healing wounds",
            "Foamy white patches on the eye surface (Bitot's spots) — a sign of more advanced deficiency",
        ],
        "causes": [
            "Chronically low intake of vitamin A-rich foods over an extended period",
            "Poor fat absorption — vitamin A is fat-soluble, so conditions affecting fat digestion reduce how much the body absorbs",
            "Liver disease, which affects the body's vitamin A storage",
            "Very restrictive diets low in orange/yellow vegetables and animal-source foods",
        ],
        "foods": [
            "Carrots — about 450% of daily needs per cooked cup",
            "Sweet potatoes — about 380% of daily needs per medium potato",
            "Spinach and other dark leafy greens",
            "Liver (beef or chicken) — very high in vitamin A",
            "Eggs and mangoes",
            "Red bell peppers",
        ],
        "lifestyle": [
            "Include at least one orange/yellow vegetable or leafy green daily",
            "Pair vitamin-A-rich foods with a small amount of healthy fat (like olive oil) — this improves absorption since vitamin A is fat-soluble",
            "Get an eye exam if night vision issues are new or getting worse",
        ],
        "supplements": [
            "Vitamin A supplementation should only be taken under medical supervision — unlike water-soluble vitamins, excess vitamin A builds up in the body and can become toxic over time",
        ],
        "recovery_timeline": "Skin and general symptoms often improve within a few weeks of consistent dietary correction. Vision-related symptoms like night blindness can take longer — see a doctor if they aren't improving within 4-6 weeks.",
        "recoveryTimeline": "Skin and general symptoms often improve within a few weeks of consistent dietary correction. Vision-related symptoms like night blindness can take longer — see a doctor if they aren't improving within 4-6 weeks.",
        "recommendations": [
            "Increase intake of the foods listed above, paired with a source of dietary fat",
            "Have night-vision or eye-related symptoms checked by a doctor rather than waiting them out",
            "Avoid self-supplementing with high-dose vitamin A without medical guidance",
        ],
        "dashboard": {
            "water": 60, "protein": 55, "iron": 62, "vitaminD": 50,
            "vitaminB12": 58, "vitaminC": 60, "fiber": 52, "calcium": 55,
        },
    },

    "Vitamin B-12 deficiency": {
        "symptoms": [
            "Persistent fatigue or low energy",
            "Numbness or tingling in hands or feet",
            "Difficulty concentrating or memory lapses",
            "Pale or slightly yellow-tinged skin",
            "Sore tongue or mouth ulcers",
            "Muscle weakness",
            "Mood changes",
        ],
        "causes": [
            "Vegan or vegetarian diets without B12 supplementation or fortified foods — B12 is found almost exclusively in animal products",
            "Impaired absorption from conditions like pernicious anemia, Crohn's disease, or prior gastric surgery",
            "Age-related decline in stomach acid, which is needed to absorb B12 from food",
            "Long-term use of certain medications (e.g. metformin, acid-reflux medications) can reduce absorption",
        ],
        "foods": [
            "Eggs",
            "Dairy — milk, yogurt, cheese",
            "Fish — salmon, tuna",
            "Meat and poultry",
            "Fortified breakfast cereals",
            "Nutritional yeast — a reliable source for those on a vegan diet",
        ],
        "lifestyle": [
            "If following a vegan or vegetarian diet long-term, prioritize B12-fortified foods or discuss supplementation with a doctor",
            "Get periodic blood testing if symptoms like fatigue or tingling persist — B12 deficiency can take months to years to become noticeably symptomatic",
        ],
        "supplements": [
            "Oral, sublingual, or (for more significant absorption issues) injectable B12 supplements are commonly used — a doctor can advise on the right form and dose based on blood test results",
        ],
        "recovery_timeline": "Energy-related symptoms often begin improving within a few weeks of consistent supplementation. Neurological symptoms like numbness or tingling can take several months to fully resolve, and if longstanding, may not fully reverse — earlier treatment generally leads to better recovery, which is why testing is worth doing if symptoms persist.",
        "recoveryTimeline": "Energy-related symptoms often begin improving within a few weeks of consistent supplementation. Neurological symptoms like numbness or tingling can take several months to fully resolve, and if longstanding, may not fully reverse — earlier treatment generally leads to better recovery, which is why testing is worth doing if symptoms persist.",
        "recommendations": [
            "Get B12 levels checked with a blood test to confirm before starting high-dose supplementation",
            "If vegan or vegetarian, build a consistent plan for B12 intake rather than relying on occasional fortified foods",
            "See a doctor promptly if numbness, tingling, or memory issues are present — earlier treatment matters here",
        ],
        "dashboard": {
            "water": 62, "protein": 48, "iron": 55, "vitaminD": 40,
            "vitaminB12": 22, "vitaminC": 65, "fiber": 55, "calcium": 60,
        },
    },

    "Vitamin C deficiency": {
        "symptoms": [
            "Bleeding or swollen gums",
            "Easy bruising",
            "Small red or purple spots on the skin, from broken blood vessels",
            "Slow-healing wounds",
            "Joint pain or swelling",
            "Fatigue",
            "Loosening teeth — in more advanced, longstanding cases",
        ],
        "causes": [
            "Very low intake of fresh fruits and vegetables over an extended period — the body doesn't store vitamin C long-term",
            "Smoking, which increases the body's vitamin C requirements",
            "Restrictive diets or limited access to fresh produce",
            "Malabsorption conditions",
        ],
        "foods": [
            "Citrus fruits — oranges, lemons",
            "Bell peppers, especially red",
            "Strawberries and kiwi",
            "Broccoli and Brussels sprouts",
            "Tomatoes",
        ],
        "lifestyle": [
            "Aim for at least one vitamin-C-rich fruit or vegetable with most meals",
            "Vitamin C is sensitive to heat — raw or lightly cooked sources retain more of it than prolonged cooking",
            "Reducing smoking can lower the body's baseline vitamin C needs",
        ],
        "supplements": [
            "Vitamin C supplements are widely available and generally considered safe at recommended doses — a doctor can advise on dosing if symptoms like bleeding gums are present",
        ],
        "recovery_timeline": "Vitamin C deficiency typically responds quickly to dietary correction — fatigue and minor bruising often improve within days to a couple of weeks. Gum health and wound healing may take a few weeks longer. Persistent bleeding gums should be evaluated by a doctor regardless of dietary changes made.",
        "recoveryTimeline": "Vitamin C deficiency typically responds quickly to dietary correction — fatigue and minor bruising often improve within days to a couple of weeks. Gum health and wound healing may take a few weeks longer. Persistent bleeding gums should be evaluated by a doctor regardless of dietary changes made.",
        "recommendations": [
            "Increase fresh fruit and vegetable intake, favoring raw or lightly cooked preparation",
            "Have persistent bleeding gums checked by a doctor, not just addressed through diet",
            "If smoking, consider that it raises your body's vitamin C needs",
        ],
        "dashboard": {
            "water": 58, "protein": 55, "iron": 60, "vitaminD": 52,
            "vitaminB12": 60, "vitaminC": 20, "fiber": 50, "calcium": 55,
        },
    },

    "Vitamin D deficiency": {
        "symptoms": [
            "Bone pain or tenderness",
            "Muscle weakness or aches",
            "Fatigue",
            "Increased frequency of illness or infections",
            "Low mood",
            "In children: delayed growth or bone development issues (rare with adequate nutrition)",
        ],
        "causes": [
            "Limited sun exposure — indoor lifestyles, northern latitudes, consistent sunscreen use",
            "Darker skin pigmentation — melanin reduces the skin's vitamin D synthesis from sunlight",
            "Low dietary intake of vitamin-D-rich foods",
            "Older age — skin becomes less efficient at synthesizing vitamin D over time",
            "Higher body fat can sequester vitamin D, reducing how much is available for use in the body",
        ],
        "foods": [
            "Fatty fish — salmon, mackerel, sardines",
            "Fortified milk and plant-based milk alternatives",
            "Egg yolks",
            "Mushrooms, especially those exposed to UV light during growing",
            "Fortified cereals",
        ],
        "lifestyle": [
            "Brief regular sun exposure on bare skin (adjusted for your skin tone and climate, balanced with sun safety) can help the body produce vitamin D naturally",
            "Consider testing vitamin D levels, especially in winter months or with limited regular sun exposure",
        ],
        "supplements": [
            "Vitamin D3 supplements are commonly recommended and are generally more effective at raising blood levels than D2 — a doctor can advise on dosing based on blood test results, since needs vary significantly by individual",
        ],
        "recovery_timeline": "Vitamin D levels typically begin rising within a few weeks of consistent supplementation, sun exposure, or dietary changes. Fatigue and muscle symptoms often noticeably improve within 4-8 weeks. Bone pain, if present, may take longer to resolve and should be monitored by a doctor.",
        "recoveryTimeline": "Vitamin D levels typically begin rising within a few weeks of consistent supplementation, sun exposure, or dietary changes. Fatigue and muscle symptoms often noticeably improve within 4-8 weeks. Bone pain, if present, may take longer to resolve and should be monitored by a doctor.",
        "recommendations": [
            "Get vitamin D levels tested with a blood test, especially before starting high-dose supplementation",
            "Combine modest sun exposure with dietary sources rather than relying on one alone",
            "See a doctor if bone pain is present — this warrants evaluation beyond dietary changes",
        ],
        "dashboard": {
            "water": 55, "protein": 60, "iron": 62, "vitaminD": 20,
            "vitaminB12": 58, "vitaminC": 65, "fiber": 50, "calcium": 45,
        },
    },
}

