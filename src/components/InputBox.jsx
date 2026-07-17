import React, { useId } from "react";

function InputBox({
    label,
    amount,
    onAmountChange,
    onCurrencyChange,
    currencyOptions = [],
    selectedCurrency = "usd",
    amountDisabled = false,
    currencyDisabled = false,
}) {

    const amountInputId = useId();

    return (
        <div className="bg-white p-4 rounded-lg text-sm flex flex-col gap-3">

            {/* Top Label */}
            <p className="text-black/60 font-medium">
                {label}
            </p>

            {/* Content */}
            <div className="flex justify-between items-center gap-4">

                {/* Amount */}
                <div className="w-1/2">
                    <label
                        htmlFor={amountInputId}
                        className="text-black/60 mb-2 inline-block"
                    >
                        Amount
                    </label>

                    <input
                        id={amountInputId}
                        className="outline-none w-full bg-transparent py-1.5"
                        type="number"
                        placeholder="Amount"
                        disabled={amountDisabled}
                        value={amount}
                        onChange={(e) =>
                            onAmountChange &&
                            onAmountChange(Number(e.target.value))
                        }
                    />
                </div>

                {/* Currency */}
                <div className="w-1/2 flex flex-wrap justify-end text-right">
                    <p className="text-black/60 w-full mb-2">
                        Currency Type
                    </p>

                    <select
                        className="rounded-lg px-2 py-1 bg-gray-100 cursor-pointer outline-none"
                        value={selectedCurrency}
                        onChange={(e) =>
                            onCurrencyChange &&
                            onCurrencyChange(e.target.value)
                        }
                        disabled={currencyDisabled}
                    >
                        {currencyOptions.map((currency) => (
                            <option
                                key={currency}
                                value={currency}
                            >
                                {currency.toUpperCase()}
                            </option>
                        ))}
                    </select>
                </div>

            </div>
        </div>
    );
}

export default InputBox;