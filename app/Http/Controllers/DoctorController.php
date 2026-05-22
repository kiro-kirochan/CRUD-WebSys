<?php

namespace App\Http\Controllers;

use App\Models\Doctor;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class DoctorController extends Controller
{
    /**
     * Display a listing of doctors with optional search and filter.
     */
    public function index(Request $request)
    {
        $query = Doctor::query();

        // Live search by name or email
        if ($request->has('search') && !empty($request->search)) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%");
            });
        }

        // Filter by specialization
        if ($request->has('specialization') && !empty($request->specialization)) {
            $query->where('specialization', $request->specialization);
        }

        $doctors = $query->orderBy('name', 'asc')->get();

        return response()->json([
            'success' => true,
            'data' => $doctors
        ]);
    }

    /**
     * Store a newly created doctor in database.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:100',
            'email' => 'required|string|email|max:100|unique:doctors',
            'password' => 'required|string|min:6',
            'specialization' => 'required|string|max:100',
            'docFees' => 'required|numeric|min:0',
        ]);

        // Hash password and store record
        $validated['password'] = Hash::make($request->password);
        $doctor = Doctor::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Doctor created successfully!',
            'data' => $doctor
        ], 210); // 201 Created
    }

    /**
     * Display the specified doctor.
     */
    public function show(Doctor $doctor)
    {
        return response()->json([
            'success' => true,
            'data' => $doctor
        ]);
    }

    /**
     * Update the specified doctor in database.
     */
    public function update(Request $request, Doctor $doctor)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:100',
            'email' => [
                'required',
                'string',
                'email',
                'max:100',
                Rule::unique('doctors')->ignore($doctor->id),
            ],
            'password' => 'nullable|string|min:6',
            'specialization' => 'required|string|max:100',
            'docFees' => 'required|numeric|min:0',
        ]);

        // Update fields
        $doctor->name = $validated['name'];
        $doctor->email = $validated['email'];
        $doctor->specialization = $validated['specialization'];
        $doctor->docFees = $validated['docFees'];

        if (!empty($validated['password'])) {
            $doctor->password = Hash::make($validated['password']);
        }

        $doctor->save();

        return response()->json([
            'success' => true,
            'message' => 'Doctor updated successfully!',
            'data' => $doctor
        ]);
    }

    /**
     * Remove the specified doctor from database.
     */
    public function destroy(Doctor $doctor)
    {
        $doctor->delete();

        return response()->json([
            'success' => true,
            'message' => 'Doctor record deleted successfully!'
        ]);
    }

    /**
     * Fetch all unique specializations for filter options.
     */
    public function specializations()
    {
        $specializations = Doctor::select('specialization')
            ->distinct()
            ->orderBy('specialization', 'asc')
            ->pluck('specialization');

        return response()->json([
            'success' => true,
            'data' => $specializations
        ]);
    }
}
