import {
    useEffect,
    useState
} from "react";

const useCurrencyInfo = (currency) => {
    const [currencyInfo, setCurrencyInfo] = useState({});

    useEffect(() => {
        fetch(`https://latest.currency-api.pages.dev/v1/currencies/${currency}.json`)
            .then((res) => res.json())
            .then((data) => {
                setCurrencyInfo(data[currency]);
            })
            .catch((err) => console.log(err));
    }, [currency]);

    return currencyInfo;
};

export default useCurrencyInfo;