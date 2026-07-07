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

