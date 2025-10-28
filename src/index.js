import express from "express";
import {Router} from "express";
import { config } from "./config/env.js";

const router = Router();

const server = express();

server.use(router);

server.listen(config.port, () => {
    console.log(`server1 running on https://localhost:${config.port}`)
});
router.get('/', (req, res) => {
    res.send('Hello Earth')
});
router.get('/api/user', (req, res) => {
    res.send('The api users endpoinrt')
});