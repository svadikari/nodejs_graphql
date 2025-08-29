import axios from 'axios'

export const getProductDetailsById = async (productId) => {
    console.log(process.env.AUTH_TOKEN);
    try {
        const response = await axios.get(`${process.env.PRODUCT_API_URL}/${productId}`, {
            headers: {
                'Authorization': process.env.AUTH_TOKEN
            }
        })
        console.log(response.status)
        console.log(response.data)
        return response.status === 200 ? response.data : null;
    } catch (error) {
        console.log(error)
        return null
    }
}
