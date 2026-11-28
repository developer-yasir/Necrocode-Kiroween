import { LegacyCodeSample } from './types';

export const LEGACY_SAMPLES: LegacyCodeSample[] = [
  {
    id: 'cobol-banking',
    title: 'BankCore Interest & Penalty Matrix',
    language: 'COBOL',
    year: 1985,
    origin: 'First Federal Mainframe (OS/390)',
    description: 'Vintage batch COBOL routine calculating compound daily interest, tier-based credit score penalties, and risk surcharges.',
    vulnerabilityAlert: 'Y2K Fixed Precision Bug: Truncation risk on balances exceeding 999,999.99.',
    rotScore: 94,
    defaultTarget: 'TypeScript',
    sampleInput: {
      accountNumber: 'ACC-88319',
      principal: 25000.0,
      annualRate: 7.25,
      daysElapsed: 45,
      creditScore: 680,
    },
    code: `       IDENTIFICATION DIVISION.
       PROGRAM-ID. BNK-INTRST-CALC.
       AUTHOR. J-M-SMITH-1985.
      *----------------------------------------------------------------*
      * LEGACY BATCH INTEREST & RISK PENALTY ROUTINE                   *
      * DANGER: PIC 9(7)V99 TRUNCATES TRANSACTIONS > 10 MILLION        *
      *----------------------------------------------------------------*
       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01 WS-INPUT-PRINCIPAL      PIC 9(7)V99 VALUE 0025000.00.
       01 WS-INPUT-RATE           PIC 9(2)V99 VALUE 07.25.
       01 WS-DAYS-ELAPSED         PIC 9(3)    VALUE 045.
       01 WS-CREDIT-SCORE         PIC 9(3)    VALUE 680.
       
       01 WS-BASE-INTEREST        PIC 9(7)V99 VALUE ZEROS.
       01 WS-PENALTY-SURCHARGE    PIC 9(7)V99 VALUE ZEROS.
       01 WS-FINAL-AMOUNT         PIC 9(7)V99 VALUE ZEROS.
       01 WS-DAILY-RATE           PIC 9(1)V999999.

       PROCEDURE DIVISION.
       0000-MAIN-LOGIC.
           PERFORM 1000-CALCULATE-DAILY-RATE
           PERFORM 2000-CALCULATE-INTEREST
           IF WS-CREDIT-SCORE < 700
               PERFORM 3000-APPLY-RISK-PENALTY
           END-IF
           COMPUTE WS-FINAL-AMOUNT = WS-INPUT-PRINCIPAL + 
                                     WS-BASE-INTEREST + 
                                     WS-PENALTY-SURCHARGE
           DISPLAY "CALCULATION COMPLETE: " WS-FINAL-AMOUNT
           STOP RUN.

       1000-CALCULATE-DAILY-RATE.
           COMPUTE WS-DAILY-RATE = (WS-INPUT-RATE / 100) / 365.

       2000-CALCULATE-INTEREST.
           COMPUTE WS-BASE-INTEREST ROUNDED = 
               WS-INPUT-PRINCIPAL * WS-DAILY-RATE * WS-DAYS-ELAPSED.

       3000-APPLY-RISK-PENALTY.
           COMPUTE WS-PENALTY-SURCHARGE ROUNDED = 
               WS-INPUT-PRINCIPAL * 0.0050.`,
  },
  {
    id: 'php4-ecommerce',
    title: 'PHP 4.3 Insecure Cart Checkout',
    language: 'PHP4',
    year: 2003,
    origin: 'Pre-Modern E-Commerce Engine',
    description: 'Procedural PHP 4 checkout script using deprecated mysql_query and direct unescaped superglobals.',
    vulnerabilityAlert: 'CRITICAL SQL INJECTION: Unsanitized $_POST parameters directly concatenated into raw SQL.',
    rotScore: 89,
    defaultTarget: 'TypeScript',
    sampleInput: {
      userId: 4402,
      cartTotal: 189.5,
      taxPercent: 8.5,
      couponCode: 'HALLOWEEN2026',
    },
    code: `<?php
// legacy_checkout.php - Created 2003 (PHP 4.3.0)
// WARNING: Deprecated mysql_* extensions and raw superglobals

error_reporting(E_ALL ^ E_NOTICE);
$link = mysql_connect('localhost', 'root', 'password123');
mysql_select_db('store_legacy', $link);

$user_id = $_POST['user_id'];
$cart_total = $_POST['cart_total'];
$tax_percent = $_POST['tax_percent'];
$coupon_code = $_POST['coupon_code'];

// DANGER: Critical SQL Injection vulnerability
$sql = "SELECT discount_rate FROM coupons WHERE code = '" . $coupon_code . "'";
$res = mysql_query($sql);
$row = mysql_fetch_assoc($res);

$discount_rate = ($row) ? $row['discount_rate'] : 0.0;
$discount_amount = $cart_total * ($discount_rate / 100);
$subtotal = $cart_total - $discount_amount;
$tax_amount = $subtotal * ($tax_percent / 100);
$grand_total = $subtotal + $tax_amount;

// Deprecated global query insertion
$insert_query = "INSERT INTO orders (user_id, total, tax) VALUES ($user_id, $grand_total, $tax_amount)";
mysql_query($insert_query);

echo "ORDER PROCESSED: TOTAL = $" . sprintf("%.2f", $grand_total);
?>`,
  },
  {
    id: 'python2-scraper',
    title: 'Python 2.7 Concurrent Batch Worker',
    language: 'Python2',
    year: 2011,
    origin: 'Legacy AdTech Log Parser',
    description: 'Deprecated Python 2.7 script utilizing xrange, old string interpolation, and thread module with broken Unicode handling.',
    vulnerabilityAlert: 'EOL Python 2 Runtime: Deprecated urllib2, raw byte decoding failures, GIL deadlock risk.',
    rotScore: 81,
    defaultTarget: 'Python',
    sampleInput: {
      batchId: 'BATCH_2026_X',
      recordCount: 500,
      baseWeight: 14.8,
      multiplier: 1.25,
    },
    code: `#!/usr/bin/env python
# -*- coding: ascii -*-
# batch_worker_v2.py (Python 2.7.2 - Released 2011)

import sys
import urllib2
import thread
import time

def process_batch(batch_id, record_count, base_weight, multiplier):
    print "Processing legacy batch: %s" % batch_id
    total_score = 0.0
    
    # Deprecated xrange and raw floating precision
    for i in xrange(record_count):
        intermediate = (i * base_weight) / 100.0
        total_score += intermediate * multiplier
        
    normalized = round(total_score / record_count, 4)
    print "Batch %s completed with normalized index: %f" % (batch_id, normalized)
    return {
        "batch_id": batch_id,
        "records_processed": record_count,
        "normalized_score": normalized,
        "status": "PROCESSED_OK"
    }

if __name__ == '__main__':
    result = process_batch("BATCH_2026_X", 500, 14.8, 1.25)
    print "RESULT DICT:", result`,
  },
  {
    id: 'c-matrix-math',
    title: 'Vintage C (1994) Buffer & Matrix Engine',
    language: 'C',
    year: 1994,
    origin: 'Industrial Robotics Firmware',
    description: 'Old C89 routine using unsafe gets(), raw pointers, stack allocation, and unbounded string manipulation.',
    vulnerabilityAlert: 'CRITICAL BUFFER OVERFLOW: Unbounded gets() and direct pointer arithmetic without boundary checks.',
    rotScore: 96,
    defaultTarget: 'Rust',
    sampleInput: {
      vectorA: [12.5, 4.0, 7.8],
      vectorB: [3.2, 8.5, 1.1],
      scalarAlpha: 2.5,
    },
    code: `#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Legacy Vector Kinematics Calculation (C89 - 1994) */
/* WARNING: Contains dangerous gets() and unchecked stack buffers */

void compute_kinematic_dot(double *a, double *b, int len, double scalar, double *out_dot, double *out_scaled) {
    char log_buffer[32]; /* Buffer overflow risk */
    int i;
    double dot = 0.0;
    
    for (i = 0; i < len; i++) {
        dot += (*(a + i)) * (*(b + i));
    }
    
    *out_dot = dot;
    *out_scaled = dot * scalar;
    
    /* Dangerous strcpy without bounds */
    sprintf(log_buffer, "CALC_DOT=%0.2f", *out_scaled);
    printf("LOG: %s\\n", log_buffer);
}

int main() {
    double vec1[3] = {12.5, 4.0, 7.8};
    double vec2[3] = {3.2, 8.5, 1.1};
    double dot, scaled;
    
    compute_kinematic_dot(vec1, vec2, 3, 2.5, &dot, &scaled);
    printf("FINAL RESULT: DOT=%0.4f SCALED=%0.4f\\n", dot, scaled);
    return 0;
}`,
  },
  {
    id: 'fortran-physics',
    title: 'Fortran 77 Atmospheric Trajectory',
    language: 'Fortran',
    year: 1979,
    origin: 'Aerospace Simulation Suite',
    description: 'Punchcard-era Fortran 77 aerodynamic drag and parabolic trajectory calculator with arithmetic IF and GOTO loops.',
    vulnerabilityAlert: 'Spaghetti Control Flow: Fixed column 72 card boundary, arithmetic GOTO jumps, zero modular encapsulation.',
    rotScore: 92,
    defaultTarget: 'Rust',
    sampleInput: {
      initialVelocity: 850.0,
      angleDegrees: 45.0,
      dragCoefficient: 0.024,
      gravity: 9.80665,
    },
    code: `C     FORTRAN 77 AERODYNAMIC TRAJECTORY SIMULATION
C     WRITTEN 1979 - AEROSPACE BALLISTICS DIVISION
      PROGRAM TRAJEC
      REAL V0, ANGLE, DRAG, GRAV, RAD, VX, VY, T, X, Y
      INTEGER STEP
      
      V0 = 850.0
      ANGLE = 45.0
      DRAG = 0.024
      GRAV = 9.80665
      
      RAD = ANGLE * 3.14159265 / 180.0
      VX = V0 * COS(RAD)
      VY = V0 * SIN(RAD)
      T = 0.0
      STEP = 0

  100 CONTINUE
      T = T + 1.0
      X = VX * T - 0.5 * DRAG * (T ** 2)
      Y = VY * T - 0.5 * GRAV * (T ** 2)
      STEP = STEP + 1
      
      IF (Y .LE. 0.0 .AND. T .GT. 1.0) GOTO 200
      IF (STEP .LT. 150) GOTO 100

  200 CONTINUE
      PRINT *, 'IMPACT DETECTED AT TIME: ', T
      PRINT *, 'FINAL HORIZONTAL RANGE: ', X
      STOP
      END`,
  },
];
