import express from "express";
import date from "./date.js";

const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({extended: true}));

let Items = [];
let workList = [];
app.get("/", function(req, res) {
    res.render("list", {
        listTitle: date(),
        newListItems: Items
    });
});

app.get("/work", function(req, res) {
    res.render("list", {
        listTitle: "Work List",
        newListItems: workList
    });
});

app.get("/about", function(req, res) {
    res.render("about");
})

app.post("/", function(req, res) {
    let Item = req.body.newItem;
    let List = req.body.list;
    if (List === "Work") {
        workList.push(Item);
        res.redirect("/work");
    } else {
        Items.push(Item);
        res.redirect("/");
    };
});


app.listen(3000, function() {
    console.log("Server running on port 3000!");
});
