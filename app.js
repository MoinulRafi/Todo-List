import express from "express";
import date from "./date.js";
import mongoose from "mongoose";
import ejs from "ejs";
import _ from "lodash";
import dotenv from "dotenv";
dotenv.config();
mongoose.connect(process.env.STRING);

const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({extended: true}));

const itemschema = new mongoose.Schema({
    name: String
});
const Item = mongoose.model("Item", itemschema);

const listSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    }, 
    list: [itemschema]
});
const List = mongoose.model("List", listSchema);


app.get("/", async function(req, res) {
    const items = await Item.find({});
    res.render("list", {
        listTitle: date(),
        newListItems: items
    });
});

app.get("/about", function(req, res) {
    res.render("about");
});

app.get("/:customlist", async(req, res) => {
    const customListName = _.capitalize(req.params.customlist);
    const nameFound = await List.findOne({name: customListName});
    if (nameFound) {
        res.render("list", {
            listTitle: nameFound.name,
            newListItems: nameFound.list
        });

    } else {
        await List.create({
            name: customListName,
        });
        res.redirect("/" + customListName);
    };
});

app.post("/", async function(req, res) {
    let nItem = req.body.newItem;
    let ListName = req.body.list;
    if (ListName === date()) {
        await Item.create({
            name: nItem
        });
        res.redirect("/")
    } else {
        const doc = await List.findOne({name: ListName});
        await doc.list.push({
            name: nItem
        });
        await doc.save();
        res.redirect("/" + ListName);
    };
});

app.post("/delete", async(req, res) => {
    const deleteItemId = req.body.checkbox;
    const listname = req.body.listname;
    if (listname === date()) {
        await Item.findByIdAndDelete(deleteItemId);
        res.redirect("/");
    } else {
        await List.findOneAndUpdate(
            {name: listname}, 
            {$pull: {list: {_id: deleteItemId}}}
        );
        res.redirect("/" + listname);
    };
});



app.listen(process.env.PORT || 3000, function() {
    console.log("Server running on port 3000!");
});



