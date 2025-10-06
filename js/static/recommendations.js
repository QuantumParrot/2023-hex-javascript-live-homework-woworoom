const recommendations = [
    {
        id: 1,
        customer: {
            avatar: "https://i.meee.com.tw/9Ak1Sbt.png",
            name: "高雄金城武",
        },
        product: {
            title: "Jordan 雙人床架",
            image: "https://github.com/hexschool/js-training/blob/main/%E7%AC%AC%E4%B9%9D%E9%80%B1%E4%B8%BB%E7%B7%9A%E4%BB%BB%E5%8B%99%E5%9C%96%E5%BA%AB/NiUXr6L.png?raw=true",
        },
        comment: "CP 值很高"
    },
    {
        id: 2,
        customer: {
            avatar: "https://i.meee.com.tw/MN2UUE5.png",
            name: "漂亮姊姊",
        },
        product: {
            title: "Antony 雙人床架",
            image: "https://github.com/hexschool/js-training/blob/main/%E7%AC%AC%E4%B9%9D%E9%80%B1%E4%B8%BB%E7%B7%9A%E4%BB%BB%E5%8B%99%E5%9C%96%E5%BA%AB/oJb4G1d.png?raw=true",
        },
        comment: "三年保固，讚的！"
    },
    {
        id: 3,
        customer: {
            avatar: "https://i.meee.com.tw/isjYJQn.png",
            name: "sasa",
        },
        product: {
            title: "Charles 系列儲物組合",
            image: "https://github.com/hexschool/js-training/blob/main/%E7%AC%AC%E4%B9%9D%E9%80%B1%E4%B8%BB%E7%B7%9A%E4%BB%BB%E5%8B%99%E5%9C%96%E5%BA%AB/3IATkJG.png?raw=true",
        },
        comment: "美觀實用，廚房必備"
    },
    {
        id: 4,
        customer: {
            avatar: "https://i.meee.com.tw/iiXHUNt.png",
            name: "羅生門",
        },
        product: {
            title: "Antony 雙人床架",
            image: "https://github.com/hexschool/js-training/blob/main/%E7%AC%AC%E4%B9%9D%E9%80%B1%E4%B8%BB%E7%B7%9A%E4%BB%BB%E5%8B%99%E5%9C%96%E5%BA%AB/Ps8JKlF.png?raw=true",
        },
        comment: "物超所值"
    },
    {
        id: 5,
        customer: {
            avatar: "https://i.meee.com.tw/6QuGp9T.png",
            name: "王子麵",
        },
        product: {
            title: "Louvre 雙人床架",
            image: "https://github.com/hexschool/js-training/blob/main/%E7%AC%AC%E4%B9%9D%E9%80%B1%E4%B8%BB%E7%B7%9A%E4%BB%BB%E5%8B%99%E5%9C%96%E5%BA%AB/Ed7bxLr.png?raw=true",
        },
        comment: "租屋用恰恰好" 
    },
    {
        id: 6,
        customer: {
            avatar: "https://i.meee.com.tw/YRWBAgN.png",
            name: "舊的不去新的布萊德彼特",
        },
        product: {
            title: "Louvre 雙人床架",
            image: "https://github.com/hexschool/js-training/blob/main/%E7%AC%AC%E4%B9%9D%E9%80%B1%E4%B8%BB%E7%B7%9A%E4%BB%BB%E5%8B%99%E5%9C%96%E5%BA%AB/oJb4G1d.png?raw=true",
        },
        comment: "非常舒適，有需要會再回購"  
    },
    {
        id: 7,
        customer: {
            avatar: "https://i.meee.com.tw/yHA3TPE.png",
            name: "潔西卡",
        },
        product: {
            title: "Charles 雙人床架",
            image: "https://github.com/hexschool/js-training/blob/main/%E7%AC%AC%E4%B9%9D%E9%80%B1%E4%B8%BB%E7%B7%9A%E4%BB%BB%E5%8B%99%E5%9C%96%E5%BA%AB/kwIRna8.png?raw=true",
        },
        comment: "品質不錯，售後服務也好，大推" 
    },
    {
        id: 8,
        customer: {
            avatar: "https://i.meee.com.tw/Bjy9kMp.png",
            name: "喬尼",
        },
        product: {
            title: "Antony 床邊桌",
            image: "https://github.com/hexschool/js-training/blob/main/%E7%AC%AC%E4%B9%9D%E9%80%B1%E4%B8%BB%E7%B7%9A%E4%BB%BB%E5%8B%99%E5%9C%96%E5%BA%AB/npA3DgP.png?raw=true",
        },
        comment: "送禮自用兩相宜" 
    },
    {
        id: 9,
        customer: {
            avatar: "https://i.meee.com.tw/o7JlHMN.png",
            name: "雛子", 
        },
        product: {
            title: "Antony 單人床架",
            image: "https://github.com/hexschool/js-training/blob/main/%E7%AC%AC%E4%B9%9D%E9%80%B1%E4%B8%BB%E7%B7%9A%E4%BB%BB%E5%8B%99%E5%9C%96%E5%BA%AB/Ed7bxLr.png?raw=true",
        },
        comment: "一個人躺剛剛好" 
    },
    {
        id: 10,
        customer: {
            avatar: "https://i.meee.com.tw/6mOMWsy.png",
            name: "台北泰勒絲",
        },
        product: {
            title: "Antony 雙人床架",
            image: "https://github.com/hexschool/js-training/blob/main/%E7%AC%AC%E4%B9%9D%E9%80%B1%E4%B8%BB%E7%B7%9A%E4%BB%BB%E5%8B%99%E5%9C%96%E5%BA%AB/kwIRna8.png?raw=true",
        },
        comment: "非常舒適，躺下去就不想起來了" 
    }
];

export default recommendations;