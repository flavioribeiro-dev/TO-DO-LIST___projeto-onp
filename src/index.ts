import express, {Request, Response} from 'express';

const server = express();

server.get('/', (req: Request, res: Response) => {
    res.send('página inicial')
})

server.listen(3000, () => {
    console.log('servidor rodando')
})