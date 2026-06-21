import Express, {Request, Response, urlencoded} from 'express';
import router from './router';

const server = Express();
server.use(Express.urlencoded({extended: true}));

server.get('/', (req: Request, res: Response) => {
    res.send('página inicial')
})

server.use(router);

server.listen(3000, () => {
    console.log('servidor rodando')
})