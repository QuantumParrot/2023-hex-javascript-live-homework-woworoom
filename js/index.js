
import { base_url, api_path } from './configuration/api.js';

import { toThousands } from './helpers/utils.js';

import { toastAlert, confirmAlert } from './animation/sweetalert.js';

import recommendations from './static/recommendations.js';

(() => {

// 全域變數

let products = [];
let cartData = { carts: [] };

const recommendationList = document.querySelector('.recommendation-list');

// 初始化

(() => {

    init();
    renderRecommendation();

})();

function init() {

    getProductData();
    getCartData();

}

// 好評推薦

function renderRecommendation() {

    const upperList = recommendationList.querySelector('.upper-list');
    const lowerList = recommendationList.querySelector('.lower-list');

    const upper = [];
    const lower = [];

    recommendations.forEach((item, index) => {

        const template = /*html*/`
        <li class="recommendation-card">
            <img src="${item.product.image}" alt="${item.product.title}">
            <div class="recommendation-content">
                <div class="customer-info">
                    <img src="${item.customer.avatar}" alt="${item.customer.name}">
                    <div>
                        <p>${item.customer.name}</p>
                        <p class="recommendation-text">${item.product.title}</p>
                    </div>
                </div>
                <p>${item.comment}</p>
            </div>
        </li>
        `;

        index < 5 ? upper.push(template) : lower.push(template);

    });

    upperList.innerHTML = upper.join('');
    lowerList.innerHTML = lower.join('');

}

// 商品

const productList = document.querySelector('.product-list .list');
const filter = document.querySelector('.product-filter');

function getProductData() {

    axios.get(`${base_url}/customer/${api_path}/products`)
    .then(res => {

        products = res.data.products;

        renderCategory(res.data.products);
        renderProductData(res.data.products);

    })
    .catch(error => {

        throw new Error(error);

    })

}

function renderCategory(data) {

    let str = '';
    const categories = [];

    data.forEach(item => {

       if (categories.includes(item.category)) return;

       categories.push(item.category);
       str += /*html*/`<option value="${item.category}">${item.category}</option>`;

    })

    filter.innerHTML += str;

}

function renderProductData(data) {

    let str = '';

    data.forEach(item => {

        str += /*html*/`
        <li class="product-card">
            <h4 class="product-category">
            ${item.category}
            </h4>
            <img src="${item.images}" alt="${item.title}" title="${item.description}">
            <button class="add-cart-btn" data-id="${item.id}">加入購物車</button>
            <h3>${item.title}</h3>
            <del class="origin-price">NT$ ${toThousands(item.origin_price)}</del>
            <p class="now-price">NT$ ${toThousands(item.price)}</p>
        </li>`

    });

    productList.innerHTML = str;

}

filter.addEventListener('change', (e) => {

    let data = [];

    if (e.target.value) {

        data = products.filter(item => item.category === e.target.value);

    } else {

        data = products;

    }

    renderProductData(data);

});

productList.addEventListener('click', (e) => {

    if (e.target.nodeName !== 'BUTTON') return;

    e.target.classList.add('disabled');

    addToCart(e.target.dataset.id)
    .then(res => {

        toastAlert({ icon: 'success', title: '已加入購物車' });

        cartData = res.data;
        renderCartData(res.data);

    })
    .catch(error => {

        throw new Error(error);

    })
    .finally(() => {

        e.target.classList.remove('disabled');

    })

    /* 洧杰老師於課程示範中提供的邏輯 */

    // const id = e.target.dataset.id;

    // let currentQty = 1; 

    // cartData.carts.forEach(item => {

    //     if (item.product.id === id) { currentQty = item.quantity + 1; }

    // });

    // 然後再將兩個變數 ( id, currentQty ) 作為參數帶入 " 加入購物車 " 的函式裡

});

// 購物車

const cartMask = document.querySelector('.cart-mask');
const cartList = document.querySelector('.cart-list .list');
const total = document.querySelector('.cart-total');

function getCartData() {

    axios.get(`${base_url}/customer/${api_path}/carts`)
    .then(res => {

        cartData = res.data;
        renderCartData(res.data);

    })
    .catch(error => {

        throw new Error(error);

    })

}

function renderCartData(data) {

    let str = '';

    if (!data.carts.length) {

        cartMask.classList.remove('disabled');

    } else {

        cartMask.classList.add('disabled');

        data.carts.forEach(item => {

            str += /*html*/`
            <tr>
                <td class="text-start">
                    <div class="cart-item-title">
                        <img src="${item.product.images}">
                        <p>${item.product.title}</p>
                    </div>
                </td>
                <td class="text-end">${toThousands(item.product.price)}</td>
                <td>
                    <div class="d-flex-end position-relative">
                        <form class="item-qty-controls">
                            <button
                                type="button" class="increase-qty-btn material-icons"
                                data-id="${item.id}">
                                add
                                </button>
                            <input
                                type="number"
                                inputmode="numeric"
                                value="${item.quantity}" min="1">
                            <button
                                type="button" class="decrease-qty-btn material-icons ${item.quantity < 2 ? 'disabled' : ''}"
                                data-id="${item.id}">
                                remove
                                </button>
                        </form>
                        <div class="item-qty-loader-mask disabled" data-id="${item.id}">
                            <div class="loader"></div>
                        </div>
                    </div>
                </td>
                <td class="text-end">${toThousands(item.product.price * item.quantity)}</td>
                <td class="text-end">
                    <button type="button" class="remove-item-btn material-icons" data-id="${item.id}">clear</button>
                </td>
            </tr>
            `

        });

    }

    cartList.innerHTML = str;
    total.textContent = toThousands(data.finalTotal);

}

// 購物車 -- 加入商品

async function addToCart(productId) {

    try {

        const cart = cartData.carts.find(item => item.product.id === productId);

        const data = { productId, quantity: cart ? cart.quantity : 0 }

        data.quantity ++;

        return await axios.post(`${base_url}/customer/${api_path}/carts`, { data });
        
    } catch (error) { return error; }

}

// 購物車 -- 編輯數量 & 刪除單筆

function debounce(fn) {

    let timer;

    return (data) => {

        if (timer) {

            clearTimeout(timer);

        }

        timer = setTimeout(() => {

            fn(data);

        }, 500);

    }

}

const debouncer = debounce(changeItemQuantity);

cartList.addEventListener('click', (e) => {

    if (e.target.nodeName !== 'BUTTON') return;

    const classList = e.target.classList;

    const id = e.target.dataset.id;

    /* 編輯數量 */

    if (classList.contains('increase-qty-btn') || classList.contains('decrease-qty-btn')) {
        
        const input = e.target.parentNode.querySelector('input');

        const increase = e.target.parentNode.querySelector('.increase-qty-btn');
        const decrease = e.target.parentNode.querySelector('.decrease-qty-btn');

        let currentQty = Number(input.value);

        if (e.target === increase) {

            input.value = currentQty + 1;

        }

        if (e.target === decrease) {

            input.value = currentQty > 1 ? currentQty - 1 : 1;

        }

        input.value > 1 ? decrease.classList.remove('disabled') : decrease.classList.add('disabled');

        debouncer({ id, quantity: Number(input.value) });

    }

    /* 刪除單筆 */

    if (classList.contains('remove-item-btn')) {

        classList.add('disabled');

        removeItem(id)
        .then(res => {

            toastAlert({ icon: 'success', title: '已刪除商品' });

            cartData = res.data;
            renderCartData(res.data);

        })
        .catch(error => {

            throw new Error(error);

        })
        .finally(() => {
            
            classList.remove('disabled');
        
        })

    }

});

cartList.addEventListener('change', (e) => {

    const decrease = e.target.parentNode.querySelector('.decrease-qty-btn');
    const id = decrease.dataset.id;

    const error = validate({ quantity: e.target.value }, {

        quantity: {

            numericality: {

                onlyInteger: true,
                greaterThanOrEqualTo: 1,

            }

        }

    });

    if (error) {

        e.target.value = cartData.carts.find(item => item.id === id).quantity;

        return;

    }

    e.target.value > 1 ? decrease.classList.remove('disabled') : decrease.classList.add('disabled');

    debouncer({ id, quantity: Number(e.target.value) });
    
});

function changeItemQuantity(data) {

    const { id } = data;

    const loader = cartList.querySelector(`.item-qty-loader-mask[data-id="${id}"]`);
    
    loader.classList.remove('disabled');

    axios.patch(`${base_url}/customer/${api_path}/carts`, { data })
    .then(res => {

        toastAlert({ icon: 'success', title: '已修改商品數量' });

        cartData = res.data;
        renderCartData(res.data);

    })
    .catch(error => {
        
        throw new Error(error);

    })
    .finally(() => {

        loader.classList.add('disabled');

    });

}

async function removeItem(id) {

    try {

        return await axios.delete(`${base_url}/customer/${api_path}/carts/${id}`);
        
    } catch (error) { return error; }

}

// 購物車 -- 刪除全部

const removeAll = document.querySelector('.remove-all-btn');

removeAll.addEventListener('click', removeAllItems);

function removeAllItems(e) {

    if (!cartData.carts.length) return;

    confirmAlert({

        icon: 'warning', title: '確定清空購物車？', text: '此操作無法復原'

    }).then(result => {

        if (result.isConfirmed) {

            e.target.classList.add('disabled');

            axios.delete(`${base_url}/customer/${api_path}/carts`)
            .then(res => {

                toastAlert({ icon: 'success', title: '已清空您的購物車' });

                cartData = res.data;
                renderCartData(res.data);

            })
            .catch(error => {

                throw new Error(error);

            })
            .finally(() => {
                
                e.target.classList.remove('disabled');
            
            })

        }
        
    });

}

// 訂單 - 送出

const form = document.querySelector('.order-form');

form.addEventListener('submit', (e) => {

    e.preventDefault();

    if (!cartData.carts.length) {

        toastAlert({

            icon: 'warning', title: '購物車內無商品', position: 'center',
            timerProgressBar: false

        });

        return;

    }

    const user = { name: '', tel: '', email: '', address: '', payment: '' }

    user.name = e.target.querySelector('#name').value.trim();
    user.address = e.target.querySelector('#address').value.trim();
    user.email = e.target.querySelector('#email').value.trim();
    user.tel = e.target.querySelector('#tel').value.trim();
    user.payment = e.target.querySelector('#payment').value;

    const errors = checkOrderForm(user);

    if (errors) {

        Object.keys(user).forEach(field => {

            const element = e.target.querySelector(`[data-message="${field}"]`);

            let message = '';

            if (errors[field]) {

                message = errors[field][0].replace(/^\w{1,}\s/, '');

            }

            element.textContent = message;

        })
        
    } else {

        const btn = e.target.querySelector('input[type="submit"]');

        btn.classList.add('disabled');

        axios.post(`${base_url}/customer/${api_path}/orders`, {

            data: { user }
            
        })
        .then(res => {

            toastAlert({ icon: 'success', title: '感謝您的訂購！', position: 'center' });

            e.target.reset();
            getCartData();

        })
        .catch(error => {

            throw new Error(error);

        })
        .finally(() => {

            btn.classList.remove('disabled');

        })

    }

});

// 訂單 - 驗證

function checkOrderForm(formData) {

    const constraints = {

        name: {

            presence: {

                allowEmpty: false,
                message: '姓名為必填欄位',

            },

            length: {

                maximum: 20,
                message: '長度不可超過 20 字',

            },

        },

        tel: {

            presence: {

                allowEmpty: false,
                message: '手機為必填欄位',

            },

            format: {

                pattern: /^09\d{8}/,
                message: '請輸入臺灣區域的手機號碼',

            },

        },

        email: {

            presence: {

                allowEmpty: false,
                message: '電子信箱為必填欄位',

            },

            email: {

                message: '電子信箱格式不正確',

            }

        },

        address: {

            presence: {

                allowEmpty: false,
                message: '地址為必填欄位',

            },

            length: {

                maximum: 50,
                message: '長度不可超過 50 字',

            },

        },

    }

    return validate(formData, constraints);

}

// 訂單 - 生成假資料

const createInfo = document.querySelector('.create-info-btn');

createInfo.addEventListener('click', createRandomInfo);

function createRandomInfo() {

    const data = { name: '', tel: '0912345678', email: '', address: '' }

    axios.get('https://randomuser.me/api/')
    .then(res => {

        const result = res.data.results[0];
        
        const { name, location, email } = result;

        data.email = email;
        data.address = `${location.street.number} ${location.street.name}, ${location.city}, ${location.country}`;
        data.name = `${name.first} ${name.last}`;

        Object.keys(data).forEach(key => {

            const input = form.querySelector(`#${key}`);
            input.value = data[key];

        });

    })
    .catch(error => {

        throw new Error(error);

    })

}

})();