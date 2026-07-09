import { object, string } from 'yup';

export const GetSchema = object().shape({
    status: string().required().test('isValid', (status) => {
        if(status === "in_progress" || status === 'completed' || status === 'to_do') {
            return true;
        } else {
            return false;
        }
    })
});

export const GetByIdSchema = object().shape({
    id_task: string().required(),
})

export const AddSchema = object().shape({
    id: string().required(),
    descricao: string().required('quantidade máxima de caracteres: 10').max(10),
    date: string().required('informação necessária'),
    status: string().required().test('addIsValid', (status) => {

        if(status === 'completed' || status === 'in_progress' || status === 'to_do') {
            return true
        } else {
            return false
        }
    })
})

export const UpdateSchemaParams = string().required();
export const UpdateSchema = object().shape({
    id: string().required(),
    descricao: string().required(),
    date: string().required(),
    status: string().required().test('isValid', (status) => {

        if(status === 'completed' || status === 'in_progress' || status === 'to_do') {
            return true
        } else {
            return false
        }
    })
})

export const DeleteSchema = string().required();


