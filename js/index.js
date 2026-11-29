function displayRandomRecipe()
{

}

var recipes=[
    // Teriyaki Chicken Bowl
    {
        image:"Images_ass_7/photo-1546069901-ba9599a7e63c.avif",
        title:"Teriyaki Chicken Bowl",
        desc:"Sweet and savory chicken over rice with vegetables",
        rating:"4.7",
        reviews:"(367 reviews)",
        prep:"15 min",
        cook:"20 min",
        Serving:"2 people",
        level:"Easy",
        cuisine:"Asian",
        ingredients: [
            "400g chicken thighs, sliced",
            "1/2 cup teriyaki sauce",
            "2 cups cooked rice",
            "1 broccoli head, florets",
            "1 carrot, julienned",
            "Sesame seeds",
            "Green onions, sliced",
            "1 tablespoon sesame oil"
        ],
        Instruction: [
           " Heat sesame oil in a pan. Cook chicken until browned on all sides.",
           "Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.",
           "Meanwhile, steam broccoli and carrots until tender-crisp.",
           "Divide rice between bowls.",
           "Top with teriyaki chicken and steamed vegetables.",
        ],
        nutrition:{
            Calories :"540 kcal",
            protein: "42g",
            carbs: "58g",
            fat: "14g",
            fiber: "4g",
            sodium: "1240mg"
        },
        tips:[
            "Use chicken thighs for juicier meat",
            " Make homemade teriyaki sauce for better flavor control",
            "Add edamame for extra protein",
            "Meal prep by cooking rice and chicken ahead",
        ]
        
    
    },
    // Caprese Sandwich
    {
        image:"Images_ass_7/photo-1509722747041-616f39b57569.avif",
        title:"Caprese Sandwich",
        desc:"Fresh Italian sandwich with mozzarella, tomato, and basil",
        rating:"4.5",
        reviews:"(189 reviews)",
        prep:"10 min",
        cook:"5 min",
        Serving:"2 people",
        level:"Easy",
        cuisine:"Italian",
        ingredients: [
            "1 ciabatta bread",
            "200g fresh mozzarella, sliced",
            "2 large tomatoes, sliced",
            "Fresh basil leaves",
            "3 tablespoons pesto",
            "2 tablespoons balsamic glaze",
            "Olive oil",
            "Salt and pepper"
        ],
        Instruction: [
           " Slice ciabatta bread in half horizontally.",
           "Toast bread lightly until just crispy.",
           "Spread pesto on both sides of bread.",
           "Layer mozzarella slices, tomato slices, and fresh basil leaves.",
           "Drizzle with olive oil and balsamic glaze. Season with salt and pepper.",
        ],
        nutrition:{
            Calories :"480 kcal",
            protein: "22g",
            carbs: "48g",
            fat: "22g",
            fiber: "4g",
            sodium: "680mg"
        },
        tips:[
            "Use ripe, in-season tomatoes for best flavor",
            " Buffalo mozzarella is traditional but harder to slice",
            "Toast bread lightly - not too crispy",
            "Add prosciutto or salami for a heartier sandwich",
        ]
        

    },
    // Beef Burger لسا
    {
        image:"Images_ass_7/photo-1568901346375-23c9450c58cd.avif",
        title:"Classic Beef Burger",
        desc:"Juicy homemade burger with all the fixings",
        rating:"4.6",
        reviews:"(421 reviews)",
        prep:"15 min",
        cook:"20 min",
        Serving:"4 people",
        level:"Easy",
        cuisine:"American",
        ingredients: [
            "500g ground beef (80/20)",
            "4 burger buns",
            "4 slices cheddar cheese",
            "Lettuce leaves",
            "Tomato slices",
            "Red onion, sliced",
            "Pickles",
            "Burger sauce or condiments"
        ],
        Instruction: [
           "Season patties generously with salt and pepper on both sides.",
           "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
           "Add cheese slices in the last minute of cooking and cover to melt.",
           "Toast burger buns lightly on the grill or in a pa",
           "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce.",
        ],
        nutrition:{
            Calories :"650 kcal",
            protein: "38g",
            carbs: "42g",
            fat: "35g",
            fiber: "2g",
            sodium: "920mg"
        },
        tips:[
            "Don't press down on burgers while cooking - keeps them juicy",
            " Make indent in center to prevent burger from puffing up",
            "Let patties rest for 2-3 minutes before serving",
            "Toast buns for better texture and flavor",
        ]
        

    },
    // Chicken Stir-Fry 
    {
        image:"Images_ass_7/photo-1603133872878-684f208fb84b.avif",
        title:"Chicken Stir-Fry",
        desc:"Quick and healthy stir-fry with colorful vegetables",
        rating:"4.5",
        reviews:"(324 reviews)",
        prep:"15 min",
        cook:"15 min",
        Serving:"4 people",
        level:"Easy",
        cuisine:"Asian",
        ingredients: [
            "500g chicken breast, sliced",
            "2 bell peppers, sliced",
            "1 broccoli head, florets",
            "2 carrots, julienned",
            "3 tablespoons soy sauce",
            "2 tablespoons oyster sauce",
            "1 tablespoon sesame oil",
            "2 cloves garlic, minced",
            "Fresh ginger, grated",
        ],
        Instruction: [
           "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
           "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
           "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
           "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
           "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
        ],
        nutrition:{
            Calories :"320 kcal",
            protein: "34g",
            carbs: "18g",
            fat: "12g",
            fiber: "5g",
            sodium: "840mg"
        },
        tips:[
            "Cut all ingredients before starting to cook",
            " Keep heat high for authentic stir-fry texture",
            "Don't overcrowd the wok or vegetables will steam",
            "Add cashews or peanuts for extra crunch",
        ]
        

    },
    // creamy spaghetti  
    {
        image:"Images_ass_7/photo-1612874742237-6526221588e3.avif",
        title:"Creamy Spaghetti Carbonara",
        desc:"A classic Italian pasta dish with eggs, cheese, and pancetta",
        rating:"4.8",
        reviews:"(234 reviews)",
        prep:"15 min",
        cook:"20 min",
        Serving:"4 people",
        level:"Easy",
        cuisine:"Italian",
        ingredients: [
            "400g spaghetti pasta",
            "200g pancetta or guanciale, diced",
            "4 large eggs",
            "100g Pecorino Romano cheese, grated",
            "50g Parmesan cheese, grated",
            "Freshly ground black pepper",
            "Salt for pasta water",
            
        ],
        Instruction: [
           " Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
           "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
           "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
           "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
           "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
           "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!",
        ],
        nutrition:{
            Calories :"520 kcal",
            protein: "28g",
            carbs: "62g",
            fat: "18g",
            fiber: "3g",
            sodium: "680mg"
        },
        tips:[
            "Use room temperature eggs for a smoother sauce consistency",
            "Work quickly when mixing eggs with hot pasta to avoid scrambling",
            "Reserve extra pasta water - it's the secret to perfect creaminess",
            "Freshly grated cheese makes all the difference in flavor",
            "Never add cream - authentic carbonara is made with eggs only",
        ]
        

    },
]

 var currentRecipe = 0;

function displayRandomRecipe() {

    var randomNumber = Math.floor(Math.random() * recipes.length);

    currentRecipe = randomNumber;

    var recipe = recipes[currentRecipe];

    

    document.getElementById("meal-img").src = recipe.image;
    document.getElementById("meal-title").innerHTML = recipe.title;
    document.getElementById("meal-desc").innerHTML = recipe.desc;
    document.getElementById("meal-rating").innerHTML = recipe.rating;
    document.getElementById("meal-reviews").innerHTML = recipe.reviews;
    document.getElementById("prep-time").innerHTML = recipe.prep;
    document.getElementById("cook-time").innerHTML = recipe.cook;
    document.getElementById("Serving").innerHTML = recipe.serving;
    document.getElementById("meal-level").innerHTML = recipe.level;
    document.getElementById("meal-cuisine").innerHTML = recipe.cuisine;

    var cartona = "";

    for (var i = 0; i < recipe.ingredients.length; i++) {

        cartona += `
            <li class="p-3">
                <span class="order2">${i + 1}</span>
                <span class="write">${recipe.ingredients[i]}</span>
            </li>
        `;
    }

    document.getElementsByClassName("section1")[0].getElementsByTagName("ul")[0].innerHTML = cartona;

    var cartona2 = "";

    for (var i = 0; i < recipe.instructions.length; i++) {

        cartona2 += `
            <li class="p-5">
                <span class="order fw-bold">${i + 1}</span>
                <span class="write">${recipe.instructions[i]}</span>
            </li>
        `;
    }

    document.getElementsByClassName("tap-1")[0].getElementsByTagName("ul")[0].innerHTML = cartona2;


    document.getElementById("cal-val").innerHTML = recipe.calories;
    document.getElementById("protein-val").innerHTML = recipe.protein;
    document.getElementById("carbs-val").innerHTML = recipe.carbs;
    document.getElementById("fat-val").innerHTML = recipe.fat;
    document.getElementById("fiber-val").innerHTML = recipe.fiber;
    document.getElementById("sodium-val").innerHTML = recipe.sodium;

    

    for (var i = 0; i < recipe.tips.length; i++) {

        document.getElementById("tip-" + (i + 1)).innerHTML = recipe.tips[i];

    }

}