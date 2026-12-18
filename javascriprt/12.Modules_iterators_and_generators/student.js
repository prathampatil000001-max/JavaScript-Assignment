export default class Student {
    constructor(name, branch) {
        this.name = name;
        this.branch = branch;
    }

    info() {
        return `${this.name} - ${this.branch}`;
    }
}