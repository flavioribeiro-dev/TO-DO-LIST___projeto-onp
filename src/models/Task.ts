interface ITask {
    descricao: string,
    date: String,
    status: 'completed' | 'in_progress' | 'to_do';
}

export default ITask;
