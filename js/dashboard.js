import { base_url, api_path, uid } from './configuration/api.js';

import { toDate } from './helpers/utils.js';

import { toastAlert, confirmAlert } from './animation/sweetalert.js';

(() => {

let orders = [];

(() => {

    init();

})();

function init() {

    axios.defaults.headers.common['Authorization'] = uid;
    getOrderData();

}

function getOrderData() {

    // console.trace('get order data');

    axios.get(`${base_url}/admin/${api_path}/orders`)
    .then(res => {

        orders = res.data.orders;
        renderOrderData(res.data.orders);

    })
    .catch(error => {

        throw new Error(error);

    })

}

const orderList = document.querySelector('.order-table .list');

function renderOrderData(orders) {

    // console.trace('render order data');

    const chartWrap = document.querySelector('.chart-wrap');

    if (!orders.length) {

        chartWrap.style = 'display: none';

        orderList.innerHTML = /*html*/`
        <tr>
            <td colspan="8" class="text-center">
            目前尚未有訂單，要喝西北風了 (ﾟдﾟ≡ﾟдﾟ)
            </td>
        </tr>`;

        return;

    }

    let str = '';

    orders = orders.toSorted((a, b) => b.createdAt - a.createdAt);

    orders.forEach(order => {

        const orderContent = order.products.map(item => /*html*/`
        <li class="product-list-item">
            <span>${item.title}</span>
            <span>× ${item.quantity}</span>
        </li>`
        ).join('');

        const createdAt = toDate(order.createdAt * 1000);

        str += /*html*/`
        <tr>
            <td>${order.createdAt}</td>
            <td>
                <p>${order.user.name}</p>
                <p><span class="material-icons">call_end</span>${order.user.tel}</p>
                <p><span class="material-icons">mail</span>${order.user.email}</p>
            </td>
            <td>${order.user.address}</td>
            <td><ul>${orderContent}</ul></td>
            <td class="text-end">${order.total}</td>
            <td>${createdAt}</td>
            <td class="order-status">
                <a href="#" data-id=${order.id}>${order.paid ? '已處理' : '未處理'}</a>
            </td>
            <td class="text-center">
                <button
                    class="remove-order-btn"
                    data-id=${order.id}
                    type="button"
                    >
                    刪除
                </button>
            </td>
        </tr>
        `;

        orderList.innerHTML = str;

    });

    chartWrap.style = 'display: block';

    changeChartType('全產品類別營收比重');

}

orderList.addEventListener('click', (e) => {

    if (!e.target.dataset.id) return;

    const classList = e.target.classList;

    classList.add('disabled');

    if (e.target.nodeName === 'BUTTON') { 
        
        confirmAlert({

            icon: 'warning', title: '確定刪除這筆訂單？', text: '此操作無法復原',

        }).then(result => {

            if (result.isConfirmed) {

                removeOrder(e.target.dataset.id)
                .then(res => {

                    toastAlert({ icon: 'success', title: '已刪除訂單' });
                    
                    orders = res.data.orders;
                    renderOrderData(res.data.orders);
                
                })
                .catch(error => {
                    
                    throw new Error(error);
                
                })
                .finally(() => {

                    classList.remove('disabled');

                })

            }

        })

    }

    if (e.target.nodeName === 'A') {

        e.preventDefault();

        e.target.innerHTML = /*html*/`<div class="loader"></div>` 

        const id = e.target.dataset.id;

        const paid = !orders.find(item => item.id === id).paid;

        changeOrderStatus({ id, paid })
        .then(res => {

            toastAlert({ icon: 'success', title: '已修改訂單狀態' });

            orders = res.data.orders;
            renderOrderData(res.data.orders);

        })
        .catch(error => {

            throw new Error(error);

        })
        .finally(() => {

            classList.remove('disabled');
            e.target.innerHTML = /*html*/`${ paid ? '已處理' : '未處理'}`

        })

    }

});

// 訂單 -- 修改狀態

async function changeOrderStatus(data) {

    try {

        return await axios.put(`${base_url}/admin/${api_path}/orders`, { data });
        
    } catch (error) { return error; }

}

// 訂單 -- 刪除單筆

async function removeOrder(id) {

    try {

        return await axios.delete(`${base_url}/admin/${api_path}/orders/${id}`);

    } catch (error) { return error; }

}

// 訂單 -- 刪除全部

const removeAll = document.querySelector('.remove-all-btn');

removeAll.addEventListener('click', (e) => {

    if (!orders.length) {

        toastAlert({
            
            icon: 'warning', title: '要先有訂單啊，兄弟', position: 'center',
            timerProgressBar: false

        });

        return;

    }

    confirmAlert({

        icon: 'warning', title: '確定刪除全部訂單？', text: '全部欸？你確定？',
        confirmButtonText: '我心意已決',

    }).then(result => {

        if (result.isConfirmed) {

            e.target.classList.add('disabled');

            removeAllOrders()
            .then(res => {

                toastAlert({ icon: 'success', title: '已刪除全部訂單' });

                orders = res.data.orders;
                renderOrderData(res.data.orders);

            })
            .catch(error => {

                throw new Error(error);

            })
            .finally(() => {

                e.target.classList.remove('disabled');

            })

        }

    })

});

async function removeAllOrders() {

    try {

        return await axios.delete(`${base_url}/admin/${api_path}/orders`);
        
    } catch (error) { return error; }

}

// 圖表

// https://c3js.org/samples/chart_pie.html

const chartTypeSelector = document.querySelector('.chart-title-select');

const chartTitle = document.querySelector('.chart-title');

chartTypeSelector.addEventListener('change', (e) => {

    if (!orders.length) return;

    changeChartType(e.target.value);

});

function changeChartType(title) {
    
    chartTitle.textContent = title;

    renderChart(orders);

}

function renderChart(orders) {

    const statistics = {};

    const products = orders.map(order => order.products).flat();

    if (chartTitle.textContent === '全產品類別營收比重') {

        products.forEach(product => {

            const category = product.category;
            const total = product.price * product.quantity;

            statistics[category] ? statistics[category] += total : statistics[product.category] = total;

        });

    }

    if (chartTitle.textContent === '前三名品項營收比重') {

        const chartRank = products.map(product => {

            const title = product.title;
            const total = product.price * product.quantity;

            return { title, total }

        }).sort((a, b) => b.total - a.total);

        if (chartRank.length > 3) {

            statistics['其它'] = 0;
            
        }

        chartRank.forEach((item, index) => {

            if (index < 3) {

                statistics[item.title] = item.total;

            } else {

                statistics['其它'] += item.total;

            }

        });

    }

    if (chartTitle.textContent === '全產品品項營收比重') {

        products.forEach(product => {

            const title = product.title;
            const total = product.price * product.quantity;

            statistics[title] ? statistics[title] += total : statistics[title] = total;

        });

    }

    const columns = Object.keys(statistics).map(key => [key, statistics[key]]).toSorted((a, b) => b[1] - a[1]);

    const chart = c3.generate({

        data: {

            columns,
            type: 'pie',

        },

        pie: {

            label: {

                format: (value, ratio, id) => d3.format('$')(value),

            }

        },

    })

    /* 洧杰老師於課程示範中提供的邏輯 ( 全產品類別營收比重 ) */

    // 以下沿用 statistics, products 兩個變數

    // const chartData = [];

    // products.forEach(item => {

    //     const total = item.price * item.quantity;

    //     statistics[item.category] ? statistics[item.category] += total : statistics[item.category] = total

    // });

    // const categoryList = Object.keys(statistics);

    // categoryList.forEach(category => {

    //     const arr = [];

    //     arr.push(category);
    //     arr.push(statistics[category]);

    //     chartData.push(arr);

    // });

    /* 洧杰老師於課程示範中提供的邏輯 ( 前三名品項營收比重 ) */

    // 以下沿用 statistics, products 兩個變數

    // const chartData = [];

    // products.forEach(item => {

    //     const total = item.price * item.quantity;

    //     statistics[item.title] ? statistics[item.title] += total : statistics[item.title] = total

    // });

    // const salesList = Object.keys(statistics);

    // salesList.forEach(item => {

    //     const arr = [];

    //     arr.push(item);
    //     arr.push(statistics[item]);

    //     chartData.push(arr);

    // });

    // 此時的 chartData 已經符合 C3 所要求的資料格式 ( 二維陣列 )

    // chartData.sort((a, b) => b[1] - a[1]);

    // 修改原始陣列 chartData 的排序 ( 由大至小 )

    // if (chartData.length > 3) {

    //     let others = 0;

    //     chartData.forEach((array, index) => {

    //         if (index > 2) { others += array[1]; }

    //     });

    //     chartData.splice(3, chartData.length, ['其它', others]);

    // }

}

})();