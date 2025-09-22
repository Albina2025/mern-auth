

export const register = async (req, res)=> {
    const {name, email, password} = register.body

    if(!name || !email || !password) {
        return res.json({success: false, message: 'Missing details'})
    }

    try {
        
    } catch (error) {
        res.json({success: false, message: error.message})
    }
}