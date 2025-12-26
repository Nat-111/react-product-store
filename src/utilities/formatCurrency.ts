const  CURRENCY_FORMATTER=new Intl.NumberFormat(undefined,{
        currency:"GHS",style:"currency"
    })

    export function FormatCurrency(amount:number)
    {
        return CURRENCY_FORMATTER.format(amount);
    }
