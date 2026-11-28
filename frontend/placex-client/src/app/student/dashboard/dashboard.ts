
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JobService, Job, JobApplication } from '../../services/job.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  jobs: Job[] = [];
  applications: JobApplication[] = [];
  loading = false;
  message = '';
  activeTab: 'jobs' | 'applications' = 'jobs';

  constructor(
    private jobService: JobService,
    public authService: AuthService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadJobs();
    this.loadApplications();
  }

  loadJobs(): void {
    this.loading = true;
    this.cdr.detectChanges();

    this.jobService.getAllJobs().subscribe({
      next: data => {
        this.jobs = data || [];
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: err => {
        this.message = err.error?.message || 'Unable to load jobs.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  loadApplications(): void {
    this.jobService.getMyApplications().subscribe({
      next: data => {
        this.applications = data || [];
        this.cdr.detectChanges();
      },
      error: err => {
        console.error('Applications error:', err);
        this.cdr.detectChanges();
      }
    });
  }

  apply(jobId: number): void {
    this.message = '';

    this.jobService.applyForJob(jobId).subscribe({
      next: res => {
        this.message = res.message || 'Application submitted!';
        this.loadApplications();
        this.cdr.detectChanges();
      },
      error: err => {
        this.message = err.error?.message || 'Unable to apply for this job.';
        this.cdr.detectChanges();
      }
    });
  }

  get acceptedCount(): number {
    return this.applications.filter(
      a => a.status?.toLowerCase() === 'accepted'
    ).length;
  }

  hasApplied(jobId: number): boolean {
    return this.applications.some(a =>
      this.jobs.some(j => j.id === jobId && a.jobTitle === j.title)
    );
  }

  switchTab(tab: 'jobs' | 'applications'): void {
    this.activeTab = tab;
    this.message = '';

    if (tab === 'applications') {
      this.loadApplications();
    }

    this.cdr.detectChanges();
  }

  logout(): void {
    this.authService.logout();
    window.location.href = '/login';
  }
}
