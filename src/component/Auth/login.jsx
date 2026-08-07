
const Login = () => {
    return (
        <div className="flex h-screen w-screen items-center justify-center">
            <div className="border-2 rounded-xl border-emerald-600 p-20">
                <form className="flex flex-col items-center justify-center">
                    <input required className="outline-none bg-transparent border-2 border-emerald-600 rounded-full py-3 px-5 text-xsl placeholder:text-gray-400" type="email" placeholder="Enter your email" />
                    <input required className="outline-none bg-transparent border-2 border-emerald-600 rounded-full py-3 px-5 text-xsl placeholder:text-gray-400" type="password" placeholder="Enter your password"/>
                    <button className="cursor-pointer text-white mt-5 outline-none border-none bg-emerald-600 rounded-full py-3 px-5 text-xsl placeholder:text-white">Login</button>
                </form>
            </div>
        </div>
    )
}

export default Login