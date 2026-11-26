import axios from 'axios';

export function getApiError(error: unknown): string {
    if (axios.isAxiosError(error)) {
        if (error.code === 'ECONNABORTED') {
            return 'Превышено время ожидания ответа';
        }

        if (!error.response) {
            return 'Не удалось подключиться к серверу';
        }

        const message = error.response.data?.message;

        if (typeof message === 'string') {
            return message;
        }

        switch (error.response.status) {
            case 401:
                return 'Необходимо авторизоваться';

            case 403:
                return 'Недостаточно прав доступа';

            case 404:
                return 'Ресурс не найден';

            case 422:
                return 'Проверьте введённые данные';

            case 429:
                return 'Слишком много запросов. Попробуйте позже';

            case 500:
                return 'Внутренняя ошибка сервера';

            default:
                return 'Произошла ошибка запроса';
        }
    }

    if (error instanceof Error) {
        return error.message;
    }

    return 'Неизвестная ошибка';
}