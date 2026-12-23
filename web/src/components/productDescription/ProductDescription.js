import React from 'react';
import './ProductDescription.css';

const ProductDescription = ({ description }) => {
    return (
        <div className="product-description">
            <h2>Description</h2>
            <table className="description-table">
                <tbody>
                    <tr>
                        <td>{description}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};

export default ProductDescription;
