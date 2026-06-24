import { useState, createContext, useEffect} from "react";

export const CartContext = createContext({
    cart: [],
    addItem: () => {},
    removeItem: () => {},
    clearCart: () => {},
    isInCart: () => false,
    getTotalPrice: () => 0,
    getTotalItems: () => 0,
    getItemQuantity: () => 0,
});
//2. Creamos al proveedor

const carritoLS= JSON.parse(localStorage.getItem('carrito')) || []

export const CartProvider = ({children})=> {
    const [cart, setCart]= useState(carritoLS)


    useEffect(()=>{
        localStorage.setItem('carrito', JSON.stringify(cart))
    }, [cart])



    //herramientas para poder interactuar con el carrito 
    //agregar un prod al carrito
    const addItem = (item, qty)=> {
        // console.log({...item, quantity:qty})
        if(isInCart(item.id)){
                //existe, sumo cantidades
                setCart(
                    cart.map((prod)=>{
                        if(prod.id === item.id){
                            //sumar cantidades
                            return {...prod, quantity: prod.quantity + qty}
                        }else{
                            //no los modificamos
                            return prod
                        }
                    })
                )
        }else{
        //NO EXISTE EN EL CARRITO Y LO AGREGO
            setCart([...cart, {...item, quantity:qty}])
        }
    }


    //borrar carrito
    const clear = ()=> {
        setCart([])
    }

    //eliminar un item del carrito
    const removeItem = (id)=> {
        setCart(cart.filter((prod)=> prod.id !== id))
    }

    //SI EXISTE EN EL CARRITO

    const isInCart = (id)=> {
        return cart.some((prod)=> prod.id === id)
    }


    //cart total

    const total = ()=> {
        return cart.reduce((acc, prod)=> acc += (prod.quantity * prod.price),0)
    }


      const totalConImp = ()=> {
        return cart.reduce((acc, prod)=> acc += (prod.quantity * prod.price),1.5)
    }

    const totalQuantity = ()=>{
        return cart.reduce((acc, prod)=> acc += prod.quantity, 0)
    }

    //descontar stock local
    const itemQty = (id)=> {
        const itemInCart = cart.find((prod)=> prod.id === id)

        if(itemInCart){
            return itemInCart.quantity
        }else{
            //no existe
            return 0
        }

    }

    return(
        <CartContext.Provider value={{ cart, clear, addItem, removeItem, total, totalQuantity, totalConImp, itemQty, isInCart }}>
            {children}
        </CartContext.Provider>
    )
}