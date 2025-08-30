<template>
    <div class="border flex flex-col md:flex-row px-5 md:px-15
    py-5 md:py-10
    ">
        <!-- 頁面標題、產品清單 -->
        <div class="border__product-list w-full xl:w-3/4">
            <h1>Desserts</h1>

            <div class="grid 
            grid-cols-1 xl:grid-cols-3 
            gap-5 px-5 py-5">
                <div v-for="(product, index) in products" :key="'productName' + product.name" cols="12" sm="6" md="4">
                    <!-- 圖片+按鈕 -->
                    <div class="image-container">
                        <!-- 照片 -->
                        <div class="product-image">
                            <img class="product-image__photo" :src="responsiveImage(product.image)">
                        </div>

                        <!-- 按鈕-新增到購物車 -->
                        <button class="btn-add-to-cart" v-if="!product.quantity" @click="() => addQuanity(index)">
                            <img src="../assets/images/icon-add-to-cart.svg" alt="">
                            <p>Add to Cart</p>
                        </button>

                        <!-- 按鈕-修改數量 -->
                        <div class="btn-change-quanity" v-if="product.quantity">
                            <button class="quanity-button" @click="decressQuanity(index)">
                                -
                            </button>
                            <span>{{ product.quantity }}</span>
                            <button @click="addQuanity(index)">
                                +
                            </button>
                        </div>
                    </div>

                    <!-- 產品資訊 -->
                    <div class="product">
                        <p class="product__category">{{ product.category }}</p>
                        <h3 class="product__name">{{ product.name }}</h3>
                        <p class="product__price">{{ '$' + product.price }}</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- 購物車 -->
        <div class="border__card w-full xl:w-1/4">
            <h2>Your Cart {{ `(${totalQuanity})` }}</h2>

            <!-- 如果購物車空的 -->
            <span class="border__card__empty" v-if="!totalPrice">
                <img src="../assets/images/illustration-empty-cart.svg" alt="">
                <p>Your added items will appear here</p>
            </span>


            <div class="card" v-if="totalPrice" v-for="(product, index) in products">
                <div class="card__product" v-if="product.quantity">
                    <div class="card__product__detail">
                        <!-- 產品名稱 -->
                        <p class="card__product__name">
                            {{ product.name }}
                        </p>

                        <div>
                            <!-- 產品數量 -->
                            <p class="card__product__quantity">
                                {{ product.quantity + 'x' }}
                            </p>

                            <!-- 單品項總金額 -->
                            <p class="card__product__price">
                                {{ '@$' + product.price }}
                            </p>
                            <p class="card__product__total">
                                {{ '$' + product.price * product.quantity }}
                            </p>
                        </div>
                    </div>

                    <button @click="() => { removeQuanity(index) }">
                        X
                    </button>
                </div>
            </div>

            <!-- 購物車總金額 -->
            <div class="card-total" v-if="totalPrice">
                <p class="card-total__title">
                    Order Total
                </p>
                <p class="card-total__price">
                    {{ `$${totalPrice}` }}
                </p>
            </div>

            <!-- 資訊 -->
            <div class="card-info" v-if="totalPrice">
                <div>
                    <img src="../assets/images/icon-carbon-neutral.svg" alt="">
                    <p>This is a carbon-neutral delivery</p>
                </div>
            </div>

            <button class="btn-confirm" v-if="totalPrice" @click="openModal">
                Confirm Order
            </button>
        </div>

        <!-- Modal -->
        <div v-if="open" @click="closeModal" class="confirm-bg fixed inset-0 
        flex
        justify-center
        items-end md:items-center 
        ">
            <!-- Modal 內容 -->
            <div class="confirm-container w-full lg:w-2/5">
                <p class="confirm-container__title">Order Confirmed</p>
                <p class="confirm-container__description">We hope you enjoy your food!</p>

                <div class="confirm-main-info">
                    <!-- 產品列表 -->
                    <div class="confirm-products" v-for="product in products">
                        <!-- 單一產品內容 -->
                        <div class="confirm-products__item d-flex" v-if="product.quantity">
                            <div class="confirm-products__item__img">IMG</div>
                            <div class="mr-auto">
                                <p class="confirm-products__item__name">{{ product.name }}</p>
                                <span class="flex">
                                    <p class="confirm-products__item__quantity">{{ product.quantity + 'x' }}</p>
                                    <p class="confirm-products__item__price">{{ `@ $${product.price}` }}</p>
                                </span>
                            </div>
                            <p class="confirm-products__item__totalPrice self-center">{{ '$' + product.price *
                                product.quantity }}</p>
                        </div>
                    </div>

                    <!-- 總金額 -->
                    <div class="confirm-total-info flex justify-between">
                        <p class="confirm-total-info__title">Order Total</p>
                        <p class="confirm-total-info__price">{{ '$' + totalPrice }}</p>
                    </div>
                </div>
                <button class="confirm-container__confirm-button">Start New Order</button>
            </div>
        </div>
    </div>
</template>

<script>
import productsData from "../data.json";

export default {
    name: 'ProductList',
    data() {
        return {
            products: [],
            screenWidth: window.innerWidth,
            open: true
        }
    },
    methods: {
        fetchProducts() {
            const newDatas = structuredClone(productsData).map(product => ({
                ...product,
                quantity: 0
            }))

            this.products = newDatas;
        },
        responsiveImage(imagePath) {
            if (this.screenWidth >= 1264) {
                return new URL(imagePath.desktop, import.meta.url).href;
            } else if (this.screenWidth >= 960) {
                return new URL(imagePath.tablet, import.meta.url).href;
            } else if (this.screenWidth < 960) {
                return new URL(imagePath.mobile, import.meta.url).href;
            }
        },
        updateScreenWidth() {
            this.screenWidth = window.innerWidth;
        },
        addQuanity(index) {
            this.products[index].quantity += 1;
        },
        decressQuanity(index) {
            this.products[index].quantity -= 1;
        },
        removeQuanity(index) {
            this.products[index].quantity = 0;
        },
        openModal() {
            this.open = true;
        },
        closeModal() {
            this.open = false;
        }
    },
    mounted() {
        this.fetchProducts();
        window.addEventListener('resize', this.updateScreenWidth);
    },
    beforeUnmount() {
        window.removeEventListener('resize', this.updateScreenWidth);
    },
    computed: {
        totalPrice() {
            return this.products.reduce((total, product) => total + product.price * product.quantity, 0)
        },
        totalQuanity() {
            return this.products.reduce((total, product) => total + product.quantity, 0)
        }
    }
}
</script>

<style lang="scss" scoped>
@import "../assets/styles/_mixins.scss";
@import "../assets/styles/_variables.scss";
@import "tailwindcss";

h1 {
    font-size: 50px;
    font-weight: 700;
    color: $black-color;
}

.confirm-products__item {
    border-bottom: 1px solid $grey-color;
    padding: 15px 0px;

    &__img {
        margin-right: 25px;
    }

    &__name {
        font-size: 16px;
        color: $black-color;
        font-weight: 700;
    }

    &__quantity {
        font-size: 16px;
        color: $primary-color;
        font-weight: 700;
        margin-right: 10px;
    }

    &__price {
        font-size: 16px;
        color: $grey-color;
        font-weight: 400;
    }

    &__totalPrice {
        font-size: 18px;
        color: $black-color;
        font-weight: 500;
    }
}

.confirm-total-info {
    padding: 20px 0px;

    &__title {
        font-size: 14px;
        color: $black-color;
        font-weight: 500;
    }

    &__price {
        font-size: 22px;
        color: $black-color;
        font-weight: 700;
    }
}

.confirm-main-info {
    padding: 15px;
    border-radius: 10px;
    background-color: $background-color;
}

.confirm-bg {
    @include border-test;
    background-color: rgba($color: #1f1f1f, $alpha: 0.8);

    z-index: 3;
}

.confirm-container {
    background-color: $white-color;
    opacity: 1;
    border-radius: 20px;
    padding: 20px 50px;

    &__title {
        color: $black-color;
        font-weight: 700;
        font-size: 30px;
    }

    &__description {
        color: $primary-color;
        font-size: 16px;
        margin-top: 10px;
        margin-bottom: 20px;
    }

    &__confirm-button {
        @include but-container-style;
        width: 100%;
        margin-top: 20px;
        padding: 15px 0;
        font-size: 16px;
        font-weight: 700;

        :hover {
            background-color: #952c0c;
            cursor: pointer;
        }
    }
}

.border {
    background: $background-color;
    min-height: 100vh;
    width: 100vw;

    &__card {
        // width: 20%;
        padding: 20px;
        background-color: $white-color;
        border-radius: 20px;
    }
}

// 產品文字樣式
.product {
    margin-top: 15px;
    padding: 0;

    &__name {
        font-size: 16px;
        color: $primary-color;
        font-weight: bold;
    }

    ;

    &__price {
        font-size: 16px;
        color: $black-color;
        font-weight: 400;
    }

    &__category {
        font-size: 14px;
        color: $grey-color;
        letter-spacing: 1px;
    }
}

.border__card {
    @include border-test;
    border: 1px;

    h2 {
        color: $btn-color;
    }

    &__empty {
        @include flex-col-start-center;
        width: 100%;

        img {
            width: 50%;
        }

        p {
            color: $primary-color;
            font-weight: 400;
        }
    }
}

.card {
    &__product {
        @include flex-row-space-between;
        margin-top: 25px;
        border-bottom: 1px solid $grey-color;

        &__detail {
            @include flex-col-start-start;
            width: 100%;

            // 產品名稱、數量、單品項總金額
            div {
                margin-top: 5px;
                @include flex-row-start-start;
            }
        }

        &__name {
            font-size: 16px;
            color: $black-color;
            font-weight: 500;
        }

        &__quantity {
            font-size: 15px;
            color: $btn-color;
            font-weight: 700;
            margin-right: 20px;
        }

        &__price {
            font-size: 15px;
            color: $grey-color;
            font-weight: 400;
            margin-right: 15px;
        }

        &__total {
            font-size: 15px;
            color: $grey-color;
            font-weight: 500;
            margin-right: 10px;
        }

    }
}

.card-total {
    @include flex-row-space-between;
    margin-top: 25px;

    &__title {
        color: $black-color;
        font-size: 16px;
    }

    &__price {
        font-size: 25px;
        font-weight: 700;
    }
}

.card-info {
    @include flex-row-center-start;
    margin-top: 20px;

    img {
        margin-right: 10px;
    }

    p {
        color: $grey-color;
        font-size: 14px;
    }

    div {
        @include flex-row-start-start;
        background-color: $background-color;
        padding: 15px 30px;
        border-radius: 10px;
    }
}

.btn-confirm {
    @include but-container-style;
    width: 100%;
    margin-top: 20px;
    padding: 15px 0;
    font-size: 16px;
    font-weight: 700;

    :hover {
        background-color: #952c0c;
        cursor: pointer;
    }
}

// 按鈕
.image-container {
    position: relative;
}

.product-image {
    overflow: hidden;
    border-radius: 20px;

    &__photo {
        width: 100%;
        z-index: 0;
    }
}

.btn-add-to-cart {
    @include flex-center;
    @include but-outlined-style;

    width: 200px;

    position: absolute;
    bottom: 0px;
    left: 50%;
    z-index: 1;
    transform: translate(-50%, 50%);

    img {
        margin-right: 10px;
    }
}

.btn-change-quanity {
    @include flex-row-space-between;
    @include but-container-style;

    width: 200px;

    position: absolute;
    bottom: 0;
    left: 50%;
    z-index: 1;
    transform: translate(-50%, 50%);

    button {
        border: 1px solid $white-color;
        width: 25px;
        aspect-ratio: 1/1;
        border-radius: 50%;
        color: $white-color;
        
        &:hover{
            border: 1px solid $white-color;
            background-color: $white-color;
            color: $primary-color;
        }
    }
}
</style>