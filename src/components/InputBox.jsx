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
        <div className="bg-white p-4 rounded-xl text-sm flex flex-col gap-4">
            {/* Top Label */}
            <p className="text-black/60 font-semibold text-center">
                {label}
            </p>

            {/* Content */}
            <div className="flex flex-col sm:flex-row justify-between gap-4">
                {/* Amount */}
                <div className="w-full sm:w-1/2">
                    <label
                        htmlFor={amountInputId}
                        className="text-black/60 mb-2 inline-block"
                    >
                        Amount
                    </label>

                    <input
                        id={amountInputId}
                        className="outline-none w-full bg-transparent py-2 border-b border-gray-300"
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
                <div className="w-full sm:w-1/2">
                    <label className="text-black/60 mb-2 inline-block">
                        Currency
                    </label>

                    <select
                        className="w-full rounded-lg px-3 py-2 bg-gray-100 outline-none cursor-pointer"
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