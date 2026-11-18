import React from 'react';

export function ExpandableIcon({ isExpanded }) {
  return (
    <svg
      className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  );
}

export function DashboardIcon() {
    return (
        <svg className="w-4 h-4 sm:w-6 sm:h-6" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.03142 28.5482C9.03142 29.3501 9.68118 29.9998 10.4827 29.9998C11.2842 29.9998 11.934 29.3501 11.934 28.5482H9.03142ZM18.0642 28.5482C18.0642 29.3501 18.714 29.9998 19.5155 29.9998C20.3169 29.9998 20.9667 29.3501 20.9667 28.5482H18.0642ZM10.4827 29.9998C11.2842 29.9998 11.934 29.3501 11.934 28.5482C11.934 27.7465 11.2842 27.0966 10.4827 27.0966V29.9998ZM5.96633 28.5482L5.95155 29.9998H5.96633V28.5482ZM2.03435 25.1669L0.584079 25.2207C0.586285 25.2805 0.592207 25.3401 0.601785 25.3994L2.03435 25.1669ZM1.51382 11.1173L2.96411 11.0636C2.96165 10.9972 2.95463 10.931 2.94311 10.8656L1.51382 11.1173ZM3.66558 6.75861L3.00577 5.46565L2.99644 5.47049L3.66558 6.75861ZM13.215 1.88313L13.8748 3.17605L13.8777 3.17452L13.215 1.88313ZM16.7851 1.88313L16.1224 3.17452L16.1253 3.17605L16.7851 1.88313ZM26.3345 6.75861L27.0036 5.47047L26.9944 5.46569L26.3345 6.75861ZM28.4863 11.1173L27.0569 10.8656C27.0454 10.931 27.0385 10.9971 27.036 11.0634L28.4863 11.1173ZM27.9638 25.1669L29.3963 25.3994C29.406 25.3403 29.4118 25.2807 29.4141 25.2209L27.9638 25.1669ZM24.0318 28.5482V30L24.0465 29.9998L24.0318 28.5482ZM19.5155 27.0966C18.714 27.0966 18.0642 27.7465 18.0642 28.5482C18.0642 29.3501 18.714 29.9998 19.5155 29.9998V27.0966ZM10.4827 27.0966C9.68118 27.0966 9.03142 27.7465 9.03142 28.5482C9.03142 29.3501 9.68118 29.9998 10.4827 29.9998V27.0966ZM19.5155 29.9998C20.3169 29.9998 20.9667 29.3501 20.9667 28.5482C20.9667 27.7465 20.3169 27.0966 19.5155 27.0966V29.9998ZM11.934 28.5482V24.0327H9.03142V28.5482H11.934ZM11.934 24.0327C11.934 22.3395 13.3063 20.9669 14.9991 20.9669V18.0637C11.7032 18.0637 9.03142 20.7362 9.03142 24.0327H11.934ZM14.9991 20.9669C16.6919 20.9669 18.0642 22.3395 18.0642 24.0327H20.9667C20.9667 20.7362 18.2948 18.0637 14.9991 18.0637V20.9669ZM18.0642 24.0327V28.5482H20.9667V24.0327H18.0642ZM10.4827 27.0966H5.96633V29.9998H10.4827V27.0966ZM5.98111 27.0968C4.72872 27.084 3.66738 26.1712 3.46693 24.9346L0.601785 25.3994C1.0283 28.0306 3.28668 29.9727 5.95155 29.9998L5.98111 27.0968ZM3.48463 25.1133L2.96411 11.0636L0.0635568 11.171L0.584079 25.2207L3.48463 25.1133ZM2.94311 10.8656C2.74197 9.72286 3.30533 8.5817 4.33471 8.04672L2.99644 5.47049C0.842465 6.58995 -0.336356 8.97784 0.0845325 11.369L2.94311 10.8656ZM4.32539 8.05153L13.8748 3.17605L12.5552 0.590207L3.00577 5.46565L4.32539 8.05153ZM13.8777 3.17452C14.5823 2.8128 15.4178 2.8128 16.1224 3.17452L17.4479 0.591735C15.9113 -0.197245 14.0889 -0.197245 12.5522 0.591735L13.8777 3.17452ZM16.1253 3.17605L25.6747 8.05153L26.9944 5.46569L17.445 0.590207L16.1253 3.17605ZM25.6654 8.04672C26.6948 8.5817 27.2581 9.72286 27.0569 10.8656L29.9155 11.369C30.3363 8.97784 29.1575 6.58994 27.0036 5.47047L25.6654 8.04672ZM27.036 11.0634L26.5135 25.1131L29.4141 25.2209L29.9366 11.1712L27.036 11.0634ZM26.5313 24.9346C26.3308 26.1712 25.2695 27.084 24.0169 27.0968L24.0465 29.9998C26.7115 29.9727 28.9698 28.0306 29.3963 25.3994L26.5313 24.9346ZM24.0318 27.0966H19.5155V29.9998L24.0318 30V27.0966ZM10.4827 29.9998H19.5155V27.0966H10.4827V29.9998Z" fill="currentColor"/>
        </svg>
    )
}

export function CallsAnalyticsIcon() {
  return (
    <svg className="w-4 h-4 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M5 3H9L10 7L8 9C9.5 12.5 11.5 14.5 15 16L17 14L21 15V19C21 20.1 20.1 21 19 21C10.7 21 3 13.3 3 5C3 3.9 3.9 3 5 3Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path d="M17 2V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 3V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function AgentsIcon() {
  return (
    <svg className="w-4 h-4 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="6" width="16" height="12" rx="4" strokeWidth="2" />
      <circle cx="8" cy="12" r="1.5" fill="currentColor" />
      <circle cx="16" cy="12" r="1.5" fill="currentColor" />
      <path d="M12 6V3" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="3" r="1" fill="currentColor" />
    </svg>
  );
}


export function MarketplaceIcon() {
  return (
    <svg className="w-4 h-4 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 10H20L19 21H5L4 10Z" strokeWidth="2" />
      <path d="M3 6L5 10H19L21 6H3Z" strokeWidth="2" />
      <path d="M8 21V14H16V21" strokeWidth="2" />
    </svg>
  );
}


export function RevenueIcon() {
  return (
    <svg className="w-4 h-4 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3V21" stroke="currentColor" strokeWidth="2" />
      <path d="M8 7H16C17.1046 7 18 7.89543 18 9C18 10.1046 17.1046 11 16 11H8C6.89543 11 6 11.8954 6 13C6 14.1046 6.89543 15 8 15H16" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function ReportsIcon() {
  return (
    <svg className="w-4 h-4 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 3H19V21H5V3Z" stroke="currentColor" strokeWidth="2" />
      <path d="M9 7H15" stroke="currentColor" strokeWidth="2" />
      <path d="M9 11H15" stroke="currentColor" strokeWidth="2" />
      <path d="M9 15H13" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
