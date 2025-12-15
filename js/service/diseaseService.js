
async function getCases() {

    const requestOptions = {
        method: "GET",
        redirect: "follow"
    };

    try {
        let response = await fetch("https://disease.sh/v3/covid-19/all", requestOptions);
        response = await response.json();
        console.log(response)
        return response;

    } catch (error) {
        console.error(error);
    };
    
}

export default {getCases};