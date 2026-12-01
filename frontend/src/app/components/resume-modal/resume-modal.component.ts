import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-resume-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './resume-modal.component.html',
  styleUrl: './resume-modal.component.css'
})
export class ResumeModalComponent {
  activeView = signal<'pdf' | 'text'>('pdf');
  readonly pdfUrl = 'YOGARAJ_S_Resume.pdf';

  constructor(public portfolioService: PortfolioService) {}

  @HostListener('window:keydown.escape')
  onEscape(): void {
    if (this.portfolioService.isResumeModalOpen()) {
      this.close();
    }
  }

  setView(view: 'pdf' | 'text'): void {
    this.activeView.set(view);
  }

  close(): void {
    this.portfolioService.closeResumeModal();
  }

  downloadPdf(): void {
    const link = document.createElement('a');
    link.href = this.pdfUrl;
    link.download = 'YOGARAJ_S_Resume.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  openPdfInNewTab(): void {
    window.open(this.pdfUrl, '_blank');
  }

  printResume(): void {
    window.print();
  }
}
