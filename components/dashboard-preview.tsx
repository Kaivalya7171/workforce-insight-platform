"use client";

import { TrendingUp, TrendingDown, Users, AlertTriangle } from "lucide-react";

export function DashboardPreview() {
  return (
    <div className="relative">
      <div className="absolute -inset-4 rounded-2xl bg-gradient-to-r from-primary/20 to-accent/20 blur-xl" />
      <div className="relative rounded-xl border border-border bg-card p-4 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-medium text-foreground">
            Workforce Overview
          </h3>
          <span className="text-xs text-muted-foreground">
            Live Data
          </span>
        </div>

        <div className="mb-4 grid grid-cols-2 gap-3">
          <div className="rounded-lg bg-secondary p-3">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              <span className="text-xs text-muted-foreground">Employees</span>
            </div>
            <p className="mt-1 text-xl font-semibold text-foreground">1,284</p>
          </div>
          <div className="rounded-lg bg-secondary p-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              <span className="text-xs text-muted-foreground">At Risk</span>
            </div>
            <p className="mt-1 text-xl font-semibold text-foreground">47</p>
          </div>
        </div>

        <div className="mb-4 rounded-lg bg-secondary p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              Burnout Trend (30 days)
            </span>
            <div className="flex items-center gap-1 text-green-500">
              <TrendingDown className="h-3 w-3" />
              <span className="text-xs">-12%</span>
            </div>
          </div>
          <div className="flex h-16 items-end gap-1">
            {[40, 55, 48, 62, 45, 38, 52, 42, 35, 30, 28, 25].map(
              (height, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-primary to-accent"
                  style={{ height: `${height}%` }}
                />
              )
            )}
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between rounded-lg bg-secondary p-2">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-full bg-muted" />
              <div>
                <p className="text-xs font-medium text-foreground">
                  Engineering
                </p>
                <p className="text-xs text-muted-foreground">32 employees</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-amber-500">
              <TrendingUp className="h-3 w-3" />
              <span className="text-xs">High Risk</span>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-secondary p-2">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-full bg-muted" />
              <div>
                <p className="text-xs font-medium text-foreground">Sales</p>
                <p className="text-xs text-muted-foreground">28 employees</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-green-500">
              <TrendingDown className="h-3 w-3" />
              <span className="text-xs">Low Risk</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
