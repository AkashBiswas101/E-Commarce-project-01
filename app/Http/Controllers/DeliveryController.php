<?php

namespace App\Http\Controllers;

use App\Models\Delivery;
use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DeliveryController extends Controller
{
    public function dashboard()
    {
        $rider = auth()->user();

        // Deliveries assigned to rider or unassigned
        $myDeliveries = Delivery::with(['order.customer', 'order.items.product'])
            ->where(function ($q) use ($rider) {
                $q->where('delivery_person_id', $rider->id)
                  ->orWhereNull('delivery_person_id');
            })
            ->latest()
            ->get();

        $activeDeliveries = $myDeliveries->whereIn('delivery_status', ['assigned', 'picked_up', 'in_transit']);
        $completedDeliveries = $myDeliveries->where('delivery_status', 'delivered');

        return Inertia::render('Delivery/Dashboard', [
            'myDeliveries' => $myDeliveries,
            'activeCount' => $activeDeliveries->count(),
            'completedCount' => $completedDeliveries->count(),
        ]);
    }

    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'delivery_status' => 'required|in:assigned,picked_up,in_transit,delivered,cancelled',
            'notes' => 'nullable|string',
        ]);

        $delivery = Delivery::findOrFail($id);
        
        // Auto assign to current rider if unassigned
        if (!$delivery->delivery_person_id) {
            $delivery->delivery_person_id = auth()->id();
        }

        $delivery->delivery_status = $request->delivery_status;
        if ($request->filled('notes')) {
            $delivery->notes = $request->notes;
        }
        $delivery->save();

        // Sync main order status if delivered
        if ($request->delivery_status === 'delivered') {
            $delivery->order->update(['order_status' => 'delivered']);
        } elseif ($request->delivery_status === 'in_transit') {
            $delivery->order->update(['order_status' => 'shipped']);
        }

        return back()->with('success', "Delivery tracking status updated to {$request->delivery_status}.");
    }
}
