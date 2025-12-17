import { useState } from 'react';
import { reportService, ReportOptions, ProductReportData, SystemReportData, UserReportData, ReviewReportData } from '@/lib/report-service';

export interface ReportGenerationState {
  isGenerating: boolean;
  error: string | null;
  success: boolean;
}

export interface ReportGenerationResult {
  state: ReportGenerationState;
  generateProductReport: (data: ProductReportData, options?: ReportOptions) => Promise<void>;
  generateSystemReport: (data: SystemReportData, options?: ReportOptions) => Promise<void>;
  generateUserReport: (data: UserReportData, options?: ReportOptions) => Promise<void>;
  generateReviewReport: (data: ReviewReportData, options?: ReportOptions) => Promise<void>;
  downloadPDF: (blob: Blob, filename: string) => void;
  downloadCSV: (blob: Blob, filename: string) => void;
  resetState: () => void;
}

export function useReportGeneration(): ReportGenerationResult {
  const [state, setState] = useState<ReportGenerationState>({
    isGenerating: false,
    error: null,
    success: false
  });

  const generateProductReport = async (data: ProductReportData, options?: ReportOptions) => {
    setState({ isGenerating: true, error: null, success: false });
    
    try {
      const { pdfBlob, csvBlob } = await reportService.generateProductReport(data, options);
      
      const timestamp = new Date().toISOString().split('T')[0];
      const pdfFilename = `product-report-${timestamp}.pdf`;
      const csvFilename = `product-report-${timestamp}.csv`;
      
      // Download both files
      reportService.downloadFile(pdfBlob, pdfFilename);
      reportService.downloadFile(csvBlob, csvFilename);
      
      setState({ isGenerating: false, error: null, success: true });
    } catch (error) {
      console.error('Error generating product report:', error);
      setState({ 
        isGenerating: false, 
        error: error instanceof Error ? error.message : 'Failed to generate product report', 
        success: false 
      });
    }
  };

  const generateSystemReport = async (data: SystemReportData, options?: ReportOptions) => {
    setState({ isGenerating: true, error: null, success: false });
    
    try {
      const { pdfBlob, csvBlob } = await reportService.generateSystemReport(data, options);
      
      const timestamp = new Date().toISOString().split('T')[0];
      const pdfFilename = `system-report-${timestamp}.pdf`;
      const csvFilename = `system-report-${timestamp}.csv`;
      
      // Download both files
      reportService.downloadFile(pdfBlob, pdfFilename);
      reportService.downloadFile(csvBlob, csvFilename);
      
      setState({ isGenerating: false, error: null, success: true });
    } catch (error) {
      console.error('Error generating system report:', error);
      setState({ 
        isGenerating: false, 
        error: error instanceof Error ? error.message : 'Failed to generate system report', 
        success: false 
      });
    }
  };

  const generateUserReport = async (data: UserReportData, options?: ReportOptions) => {
    setState({ isGenerating: true, error: null, success: false });
    
    try {
      const { pdfBlob, csvBlob } = await reportService.generateUserReport(data, options);
      
      const timestamp = new Date().toISOString().split('T')[0];
      const pdfFilename = `user-report-${timestamp}.pdf`;
      const csvFilename = `user-report-${timestamp}.csv`;
      
      // Download both files
      reportService.downloadFile(pdfBlob, pdfFilename);
      reportService.downloadFile(csvBlob, csvFilename);
      
      setState({ isGenerating: false, error: null, success: true });
    } catch (error) {
      console.error('Error generating user report:', error);
      setState({ 
        isGenerating: false, 
        error: error instanceof Error ? error.message : 'Failed to generate user report', 
        success: false 
      });
    }
  };

  const generateReviewReport = async (data: ReviewReportData, options?: ReportOptions) => {
    setState({ isGenerating: true, error: null, success: false });
    
    try {
      const { pdfBlob, csvBlob } = await reportService.generateReviewReport(data, options);
      
      const timestamp = new Date().toISOString().split('T')[0];
      const pdfFilename = `review-report-${timestamp}.pdf`;
      const csvFilename = `review-report-${timestamp}.csv`;
      
      // Download both files
      reportService.downloadFile(pdfBlob, pdfFilename);
      reportService.downloadFile(csvBlob, csvFilename);
      
      setState({ isGenerating: false, error: null, success: true });
    } catch (error) {
      console.error('Error generating review report:', error);
      setState({ 
        isGenerating: false, 
        error: error instanceof Error ? error.message : 'Failed to generate review report', 
        success: false 
      });
    }
  };

  const downloadPDF = (blob: Blob, filename: string) => {
    reportService.downloadFile(blob, filename);
  };

  const downloadCSV = (blob: Blob, filename: string) => {
    reportService.downloadFile(blob, filename);
  };

  const resetState = () => {
    setState({ isGenerating: false, error: null, success: false });
  };

  return {
    state,
    generateProductReport,
    generateSystemReport,
    generateUserReport,
    generateReviewReport,
    downloadPDF,
    downloadCSV,
    resetState
  };
}
