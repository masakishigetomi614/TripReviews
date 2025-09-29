// src/pages/Login.tsx
import React from "react";

const Login = () => {
    return (
        <div className="p-4">
            <h2 className="text-2xl font-bold mb-4">ログイン</h2>
            <form className="flex flex-col max-w-sm">
                <input className="border p-2 mb-2" type="text" placeholder="ユーザー名" />
                <input className="border p-2 mb-2" type="password" placeholder="パスワード" />
                <button className="bg-blue-500 text-white p-2 rounded">ログイン</button>
            </form>
        </div>
    );
};

export default Login;
