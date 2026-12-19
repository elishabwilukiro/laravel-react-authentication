<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use PhpParser\Node\Stmt\TryCatch;

class AuthController extends Controller
{
    public function userRegister(Request $request)
    {
        $request->validate([
            'name' => 'required|string|min:3',
            'email' => 'required|string|unique:users',
            'password' => 'required|string|min:6',
        ]);

        $user = User::create([
            'name'  => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'email_verified_at' => Carbon::now(),
        ]);

        return response()->json([
            'status' => 201,
            'message' => 'Registration Successfully',
            'user' => $user,
        ], 201);
    }


    public function userLogin(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        if(!Auth::attempt(['email'=>$request->email, 'password'=>$request->password]))
        {
            throw ValidationException::withMessages([
                'email' => ['The provided credentials are incorrect.'],
            ]);
        }

        $user = User::where('email', $request->email)->firstOrFail();
        $access_token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'status' => 200,
            'message' => 'Login Successfully',
            'access_token' => $access_token,
            'user' => $user,
        ], 200);
    }

    public function userLogout(Request $request)
    {
        try {
            $user = $request->user();
            if($user && $user->currectAccessToken()){
                $user->currecAccessToken()->delete();
            }

            return response()->json([
                'status' => 200,
                'message' => 'Logout successful.'
            ], 200);

        } catch (\Exception $e) {

            return response()->json([
                'status' => 500,
                'message' => 'Logout failed.',
                'error' => $e->getMessage()
            ], 500);
        }
    }


}
