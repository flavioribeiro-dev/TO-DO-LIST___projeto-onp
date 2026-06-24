interface ITask {
    id: string,
    descricao: string,
    date: String,
    status: 'completed' | 'in_progress' | 'to_do';
}

export default ITask;
