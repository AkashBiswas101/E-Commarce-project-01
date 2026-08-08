<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Vendor;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class VendorController extends Controller
{
    public function index()
    {
        $vendors = Vendor::with('user')->withCount('products')->latest()->paginate(20);
        return Inertia::render('Admin/Vendors/Index', [
            'vendors' => $vendors
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Vendors/Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8',
            'store_name' => 'required|string|max:255|unique:vendors',
            'description' => 'required|string',
            'contact_email' => 'required|string|email|max:255',
            'contact_phone' => 'required|string|max:20',
            'address' => 'required|string',
            'status' => 'required|in:active,pending,suspended'
        ]);

        DB::beginTransaction();
        try {
            // Create user account
            $user = User::create([
                'name' => $request->name,
                'email' => $request->email,
                'password' => Hash::make($request->password),
                'role' => 'vendor'
            ]);

            $user->assignRole('vendor');

            // Create vendor profile
            Vendor::create([
                'user_id' => $user->id,
                'store_name' => $request->store_name,
                'slug' => Str::slug($request->store_name),
                'description' => $request->description,
                'contact_email' => $request->contact_email,
                'contact_phone' => $request->contact_phone,
                'address' => $request->address,
                'status' => $request->status,
                'rating' => 0.00
            ]);

            DB::commit();
            return redirect()->route('admin.vendors.index')->with('success', 'Vendor created successfully.');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', 'Error creating vendor: ' . $e->getMessage());
        }
    }

    public function edit(Vendor $vendor)
    {
        $vendor->load('user');
        return Inertia::render('Admin/Vendors/Edit', [
            'vendor' => $vendor
        ]);
    }

    public function update(Request $request, Vendor $vendor)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique('users')->ignore($vendor->user_id)],
            'password' => 'nullable|string|min:8',
            'store_name' => ['required', 'string', 'max:255', Rule::unique('vendors')->ignore($vendor->id)],
            'description' => 'required|string',
            'contact_email' => 'required|string|email|max:255',
            'contact_phone' => 'required|string|max:20',
            'address' => 'required|string',
            'status' => 'required|in:active,pending,suspended'
        ]);

        DB::beginTransaction();
        try {
            $user = $vendor->user;
            $userData = [
                'name' => $request->name,
                'email' => $request->email,
            ];
            
            if ($request->filled('password')) {
                $userData['password'] = Hash::make($request->password);
            }
            
            $user->update($userData);

            $vendor->update([
                'store_name' => $request->store_name,
                'slug' => Str::slug($request->store_name),
                'description' => $request->description,
                'contact_email' => $request->contact_email,
                'contact_phone' => $request->contact_phone,
                'address' => $request->address,
                'status' => $request->status
            ]);

            DB::commit();
            return redirect()->route('admin.vendors.index')->with('success', 'Vendor updated successfully.');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', 'Error updating vendor: ' . $e->getMessage());
        }
    }

    public function destroy(Vendor $vendor)
    {
        DB::beginTransaction();
        try {
            $user = $vendor->user;
            
            // Delete vendor products or they could be set to null depending on foreign key constraints
            // Standard practice is to let DB constraints handle it, but we can do it explicitly if needed.
            // Let's rely on DB cascading if set up, otherwise we just delete.
            
            $vendor->delete();
            if ($user) {
                $user->delete();
            }

            DB::commit();
            return back()->with('success', 'Vendor and associated user deleted successfully.');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', 'Error deleting vendor: ' . $e->getMessage());
        }
    }

    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:active,pending,suspended'
        ]);

        $vendor = Vendor::findOrFail($id);
        $vendor->update(['status' => $request->status]);

        return back()->with('success', 'Vendor status updated successfully.');
    }
}
