import diseaseView from '../view/diseaseView.js';
import diseaseService from '../service/diseaseService.js';

export async function init() {
    const cases = await diseaseService.getCases();
    console.log(cases);
    diseaseView.render(cases);
}