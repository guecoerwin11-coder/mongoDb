const appSchema = require('../model/apps')

const getAllApps = async (req, res) => {
    try{
        const app = await appSchema.find();
        res.status(200).json(app)
    }catch(err){
        res.status(500).json({message: err.message})
    }
}

const getApp = async (req, res) => {
    try{
        const app = await appSchema.findById(req.params.id);

        if(!app){
            return res.status(404).json({message: 'application content not found'})
        }

        res.status(200).json(app)
    }
    catch(err){
       res.status(500).json({message: err.message})
    }
}

const addApp = async (req, res) => {
    try{
        const app = await appSchema.create({
            name: req.body.name,
            content: req.body.content
        });

        res.status(201).json(app)
    }
    catch(err){
        res.status(500).json({message: err.message})
    }
}

const updateApp = async (req, res) => {
    try{
        const app = await appSchema.findByIdAndUpdate(
            req.params.id,
            {name: req.body.name, content: req.body.content},
            {new: true, runValidators: true}
        )

        if(!app){
           return res.status(404).json({message: 'app is not found'})
        }

        res.status(200).json(app)
    }
    catch(err){
        res.status(500).json({message: err.message})
    }
}

const delApp = async (req, res) => {
    try{
        const app = appSchema.findByIdAndDelete(req.body.id)

        if(!app){
            return res.status(404).json({message: 'application is not found'})
        }
        res.status(200).json({message: "application deleted successfully"})
    }catch(err){
        res.status(500).json({message: err.message})
    }
}

module.exports ={
    getAllApps,
    getApp,
    addApp,
    updateApp,
    delApp
}