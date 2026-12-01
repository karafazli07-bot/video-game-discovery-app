import axios from 'axios';

export default axios.create({
    baseURL: 'https://api.rawg.io/api',
    params: {
        key: '4e534fba50b84c12ab5b89e4381b97af',
    },
})