const base = {
    get() {
        return {
            url : "http://localhost:8080/secondhandBook/",
            name: "secondhandBook",
            // 退出到首页链接
            indexUrl: 'http://localhost:8080/secondhandBook/front/index.html'
        };
    },
    getProjectName(){
        return {
            projectName: "二手书交易管理系统"
        } 
    }
}
export default base
