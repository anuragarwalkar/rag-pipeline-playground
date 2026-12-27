import { client } from "./qdrant.ts";

await client.createCollection("items", {
    vectors: { size: 384, distance: "Cosine" },
});

const menuItems = [
    ["Pad Thai with Tofu", "Stir-fried rice noodles with tofu bean sprouts scallions and crushed peanuts in traditional tamarind sauce", "$13.95", "Noodles"],
    ["Grilled Salmon Fillet", "Wild-caught Atlantic salmon grilled with lemon butter and fresh herbs served with seasonal vegetables", "$24.50", "Seafood Entrees"],
    ["Mushroom Risotto", "Creamy arborio rice with mixed mushrooms parmesan truffle oil and fresh thyme", "$16.75", "Vegetarian"],
    ["Bibimbap Bowl", "Korean rice bowl with seasoned vegetables fried egg gochujang sauce and choice of protein", "$14.50", "Korean Bowls"],
    ["Falafel Wrap", "Crispy chickpea fritters with hummus tahini cucumber tomato and pickled vegetables in warm pita", "$11.25", "Mediterranean"],
    ["Shrimp Tacos", "Three soft tacos with grilled shrimp cabbage slaw chipotle aioli and fresh lime", "$13.00", "Tacos"],
    ["Vegetable Curry", "Mixed vegetables in aromatic coconut curry sauce with jasmine rice and naan bread", "$12.95", "Indian Curries"],
    ["Tuna Poke Bowl", "Fresh ahi tuna with avocado edamame cucumber seaweed salad over sushi rice with spicy mayo", "$16.50", "Poke Bowls"],
    ["Margherita Pizza", "Fresh mozzarella san marzano tomatoes basil and extra virgin olive oil on wood-fired crust", "$14.00", "Pizza"],
    ["Chicken Tikka Masala", "Tandoori chicken in creamy tomato sauce with aromatic spices served with basmati rice", "$15.95", "Indian Entrees"],
    ["Greek Salad", "Romaine lettuce tomatoes cucumbers kalamata olives feta cheese red onion with lemon oregano dressing", "$10.50", "Salads"],
    ["Lobster Roll", "Fresh Maine lobster meat with light mayo on toasted buttery roll served with chips", "$22.00", "Seafood Sandwiches"],
    ["Quinoa Buddha Bowl", "Organic quinoa with roasted chickpeas kale sweet potato tahini dressing and hemp seeds", "$13.50", "Healthy Bowls"],
    ["Beef Pho", "Traditional Vietnamese beef noodle soup with rice noodles fresh herbs bean sprouts and lime", "$12.75", "Noodle Soups"],
    ["Eggplant Parmesan", "Breaded eggplant layered with marinara mozzarella and parmesan served with pasta", "$15.25", "Italian Entrees"],
    ["Crab Cakes", "Maryland-style lump crab cakes with remoulade sauce and mixed greens", "$18.50", "Seafood Appetizers"],
    ["Tofu Stir Fry", "Crispy tofu with broccoli bell peppers snap peas in garlic ginger sauce over steamed rice", "$12.50", "Vegetarian Entrees"],
    ["Salmon Sushi Platter", "12 pieces of fresh salmon nigiri and sashimi with wasabi pickled ginger and soy sauce", "$19.95", "Sushi"],
    ["Caprese Sandwich", "Fresh mozzarella tomatoes basil pesto balsamic glaze on ciabatta bread", "$11.75", "Sandwiches"],
    ["Tom Yum Soup", "Spicy and sour Thai soup with shrimp lemongrass galangal mushrooms and kaffir lime leaves", "$11.50", "Soups"],
    ["Lentil Dal", "Red lentils simmered with turmeric cumin coriander served with rice and naan", "$11.95", "Vegan Entrees"],
    ["Fish and Chips", "Beer-battered cod with crispy fries malt vinegar and tartar sauce", "$16.00", "British Classics"],
    ["Veggie Burger", "House-made black bean and quinoa patty with avocado sprouts tomato on brioche bun", "$13.25", "Burgers"],
    ["Miso Ramen", "Rich miso broth with ramen noodles soft-boiled egg bamboo shoots nori and scallions", "$14.50", "Ramen"],
    ["Stuffed Bell Peppers", "Roasted bell peppers filled with rice vegetables herbs and melted cheese", "$13.75", "Vegetarian Entrees"],
    ["Scallop Risotto", "Pan-seared sea scallops over creamy parmesan risotto with white wine and lemon", "$26.50", "Seafood Specials"],
    ["Spring Rolls", "Fresh rice paper rolls with vegetables tofu rice noodles herbs and peanut dipping sauce", "$8.95", "Appetizers"],
    ["Oyster Po Boy", "Fried oysters with lettuce tomato pickles and remoulade on french bread", "$15.50", "Sandwiches"],
    ["Portobello Mushroom Steak", "Grilled portobello cap marinated in balsamic with roasted vegetables and quinoa", "$14.95", "Vegan Entrees"],
    ["Coconut Shrimp", "Jumbo shrimp breaded in shredded coconut served with sweet chili sauce", "$14.25", "Seafood Appetizers"],
];

const points = menuItems.map((menuItem, idx) => ({
    id: idx,
    vector: {
        text: `${menuItem[0]} ${menuItem[1]}`,
        model: "sentence-transformers/all-MiniLM-L6-v2",
    },
    payload: {
        item_name: menuItem[0],
        description: menuItem[1],
        price: menuItem[2],
        category: menuItem[3],
    },
}));

await client.upsert("items", { points });

// [-0.061597608,-0.04773359,0.021421194,0.059952956,-0.004244106,0.0576184,-0.017216122,-0.052552544,0.044050436,-0.06263793,0.11141788,-0.0494843,0.024220295,-0.056845665,0.042893324,-0.025399888,0.09310917,0.036640417,0.0056540486,-0.14808021,0.0055471123,0.013000461,-0.002612672,0.032622658,0.0023884112,-0.019501528,0.0051580863,-0.017743822,-0.043360505,-0.010040226,-0.009336153,0.06430699,-0.06715823,-0.018765304,-0.05252212,0.039647207,-0.02867828,-0.071557894,0.091239326,-0.0030672331,-0.0324841,0.013894425,0.14726548,-0.12826331,0.09963341,-0.05135233,-0.028054887,-0.043168522,0.014465762,-0.053260066,-0.00026179806,-0.02422719,0.053493522,-0.022227904,0.06453739,-0.07872085,-0.08927149,-0.01886435,-0.054223932,0.11074152,-0.0062374473,0.062925614,-0.018906659,-0.015458162,-0.060654722,-0.08223428,-0.0658698,0.017154649,0.000037677844,0.06407064,-0.020140922,0.019285623,0.07126029,0.07496424,-0.04373273,-0.0811084,0.017515179,-0.027699789,0.011643826,-0.014573402,-0.02232327,0.035660256,0.03698781,-0.02308213,-0.037782524,0.03035957,-0.071604304,0.085816786,0.003378328,0.067671195,0.062951,0.014595394,0.030967372,0.048865195,0.025567397,-0.049415767,-0.058946893,-0.096198395,-0.10317918,0.0248383,-0.029862273,0.05194882,-0.007202386,-0.054547135,0.01070131,0.0054116617,0.026528036,-0.04661077,0.02068268,0.027957441,0.012608011,0.0074469773,-0.03634611,-0.053850736,-0.08430955,-0.03698076,0.050284427,-0.0672906,-0.033772543,-0.020708457,0.02776068,-0.022780415,0.013174551,0.0034803469,-0.048874907,-0.04482652,0.048054192,7.170538e-33,0.028293354,-0.022653496,0.045720804,0.0073901317,0.0067821573,-0.044783093,0.015032068,-0.08532018,0.012342787,0.020039812,-0.085173,-0.026921296,-0.10592198,-0.005878244,0.06421792,-0.04674541,-0.103353664,0.05573392,0.061457403,-0.0141608,-0.03588135,0.02675142,0.02422091,-0.034577608,0.02615682,-0.022899104,-0.011059991,-0.107637405,-0.0040536183,0.041759998,-0.04684862,0.044717673,-0.03153009,-0.054596454,-0.11523412,-0.0025916444,-0.044076204,-0.02349582,0.0053766007,0.10606522,0.072441265,0.017684607,-0.053080235,-0.025508115,-0.087307245,0.09066261,0.05868421,0.08175986,0.0745326,-0.009780536,-0.018308535,-0.06199877,0.021490462,-0.024071889,0.00345528,-0.031438902,0.072169185,-0.012446676,-0.03897195,0.06933368,-0.0369338,-0.073480174,-0.04772827,-0.0023241257,-0.049516458,-0.049766496,-0.050404694,-0.09799436,-0.0059747775,-0.08247608,-0.023666844,0.013603209,0.058055557,-0.039699927,0.01506289,-0.06981482,0.024585461,0.017079787,-0.01347552,-0.0053287856,0.11325733,-0.02690995,0.00027072724,0.05551528,0.037724037,0.09935917,-0.07047692,0.023254918,0.13594024,-0.018222172,-0.028795011,-0.042773232,0.09837231,-0.01300077,-0.059955135,-7.454819e-33,-0.08043435,-0.0037120464,-0.03628755,0.11172459,0.03873801,-0.014744017,0.032570094,0.042636905,0.059246555,-0.044783276,-0.060334057,-0.038052328,0.05756131,-0.05237725,-0.04985719,0.09732496,0.0323403,0.12875941,-0.0045324606,-0.029425401,0.0013771937,0.010158328,0.01734061,-0.003431612,-0.014283772,0.09109553,0.04263652,0.015848463,-0.06989121,0.033169214,0.06496274,-0.14617611,0.048536554,-0.020228554,-0.013781606,-0.010119724,-0.014120094,-0.012378961,0.024123516,0.024560949,0.0037238442,0.035531763,0.0315069,0.0101931635,-0.032752324,-0.067446515,-0.069242194,-0.054471098,-0.028549396,-0.06120998,0.0015056023,-0.030446278,-0.01813054,-0.049851608,-0.042389583,-0.01734012,-0.002870694,0.028948672,-0.03270748,0.0039850236,-0.0940007,0.056380574,0.017380249,0.0028251451,0.0705621,0.025579495,-0.03030369,-0.007717039,0.009644289,-0.027834415,-0.036557425,-0.025268031,0.04172492,0.032172613,0.070339076,-0.016061405,-0.011247264,-0.009988657,0.048903745,0.07706988,0.0033606044,0.0041900314,-0.003595791,0.032732204,0.0070618293,0.088863604,0.011975445,0.032544687,0.06612993,0.015828041,0.011995017,0.038538627,0.08126403,0.077998385,0.09743102,-2.8552778e-8,0.003005156,-0.056542657,-0.08771175,0.04967232,-0.040002093,0.013957598,0.058795653,0.00798123,0.063652314,-0.08565771,-0.036979444,0.07407572,0.022762675,0.07463991,-0.05156205,-0.009216541,-0.02183816,0.114560194,0.0065819104,0.021887215,-0.010165009,0.022779334,0.03239126,-0.093141966,-0.0153290685,0.013892521,-0.050226822,0.09904184,0.08015378,0.03703273,-0.04120734,-0.084482856,-0.08934769,0.010318572,-0.052795954,0.027064135,-0.026687024,-0.016584825,-0.024165427,0.027756533,-0.0135147665,-0.07461912,0.015250087,-0.009961713,-0.03602659,0.009379272,-0.011339725,0.053837348,0.004729208,0.0064958343,-0.046104815,0.018429194,0.0104618445,0.0015085577,0.051956084,0.022551192,0.006964075,0.019861428,0.054875348,-0.046052366,-0.0038583702,0.07119834,-0.0015828379,0.08185976]