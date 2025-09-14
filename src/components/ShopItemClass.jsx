import React from "react"

class ShopItemClass extends React.Component {
    constructor({item}) {
        super();

        this.brand = item.brand;
        this.title = item.title;
        this.description = item.description;
        this.descriptionFull = item.descriptionFull;
        this.price = item.price;
        this.currency = item.currency;
    }

    render() {
        return (
            <div class="main-content">
                <h2>{this.brand}</h2>
                <h1>{this.title}</h1>
                <h3>{this.description}</h3>
                <div class="description">{this.descriptionFull}</div>
                <div class="highlight-window mobile">
                    <div class="highlight-overlay"/>
                </div>
                <div class="divider"/>
                <div class="purchase-info">
                    <div class="price">{this.currency}{this.price.toFixed(2)}</div>
                    <button>Добавить в корзину</button>
                </div>
            </div>
        )
    }

}

export default ShopItemClass