const express = require('express');
const app = express();
const fs = require('fs');
const port = 3000;

class Toy{
    constructor(product, price, id = null) {
        this.id = id;
        this.product = product;
        this.price = price;
    }

    static all() {
        return JSON.parse(fs.readFileSync('toysData.json', 'utf-8'));
    }

    static create() {
        const toys = Toy.all();
        this.id = toys.length > 0 ? toys[toys.length - 1].id + 1 : 1;

        toys.push({ id: this.id, product: this.product, price: this.price });

        fs.writeFileSync('toysData.json', JSON.stringify(toys), 'utf-8')

        return this;
    }


    static updateById(id, toyObj){

        const toys = Toy.all();
        const data = toys.find(t => t.id === id);
        if (!data) return null;

        if(toyObj.product) this.product = toyObj.product;
        if(toyObj.price) this.price = Number(toyObj.price);
        fs. writeFileSync("toysData.json", JSON.stringify(this), 'utf-8');

        return this;
    }

    static delete(id) {
        const toys = Toy.all();
        const toy = toys.find(el => el.id === id);

        if (!toy) {
            return res.status(404).json({
                status: 'fail',
                message: 'id not exist'
            });
        }

        const index = toys.findIndex(obj => obj.id === id);
        toys.splice(index, 1);

        fs.writeFileSync("./data/data.json", JSON.stringify(toys), 'utf-8');
    }
}


app.use(express.json());

const toys = JSON.parse(fs.readFileSync('toysData.json', 'utf-8'));

app.get('/api/v1/toys', (req, res) => {
    const toys = Toy.all()
    res.status(201).json({ status: "success", data:toys })
})

app.post('/api/v1/newToys', (req, res) => {

    if(!req.body){
        return res.status(404).json({status:"fail", data: "No body data"});
    }

    const result = Toy.create()
    res.status(201).json({ status: "success", data:result  })
});


app.patch('/api/update/toy:id', (req, res) => {
    const id = req.body.id;
    const result = Toy.updateById(id, {product : req.body.product, price : req.body.price});

    if(result){
        res.status(200).json({ status: "success", data:result })
    }else{
        return res.status(404).json({ status: "fail", data: "Fail to update data" });
    }

})

app.delete('/api/v1/toys/:id', (req, res) => {
    const id = Number(req.params.id);
    const result = Toy.delete(id);

    if (!result) {
        return res.status(500).json({
            status: 'error',
            message: 'File write failed'
        });
    }

    res.status(200).json({
        status: "success delete",
        data: result
    });

});

app.listen(port);