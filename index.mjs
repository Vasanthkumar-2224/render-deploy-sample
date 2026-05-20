import express from "express";

const app = express();

const users = [
    {
        id: 1,
        name: "Vasanthkumar S",
        age: 20,
        address: "Kangeyam"
    },
    {
        id: 2,
        name: "Durai Moorthi K",
        age: 20,
        address: "Sivagangai"
    },
    {
        id: 3,
        name: "Jeffrin Daris S",
        age: 20,
        address: "Karumathampatti"
    },
    {
        id: 1,
        name: "Bala Murugan G",
        age: 20,
        address: "Palani"
    }
];

app.get('/api/users', (req, res) => {
    res.status(200).json(users);
});

app.listen(process.env.PORT || 3000, () => {
    console.log("Server Started Successfully....")
})

